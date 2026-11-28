import { INITIAL_PRODUCTS } from '../data/products';
import type { Order, OrderStatus } from '../types';
import { generateOrderId, normalizeBDPhone } from '../utils/format';
import { productService } from './productService';

const ORDERS_STORAGE_KEY = 'deshi_orders_v1';

/**
 * ORDER SERVICE
 * Currently backed by localStorage for seamless frontend demo & admin testing.
 *
 * PLUG-IN POINTS FOR PRODUCTION:
 * 1. FIREBASE FIRESTORE:
 *    - Replace readOrders/writeOrders with Firestore `orders` collection reads/writes.
 *    - Use server timestamps and Firestore security rules for customer vs admin access.
 *
 * 2. SSLCOMMERZ PAYMENT GATEWAY:
 *    - Before saving an `sslcommerz` order as Paid, call your backend route `/api/sslcommerz/init`
 *      with store_id, store_passwd, total_amount, currency='BDT', tran_id, success_url, fail_url.
 *    - Verify the IPN callback / validation API (`validator/api/validationserverAPI.php`) on the server
 *      before updating `paymentStatus` to 'Paid'.
 *
 * 3. COURIER APIS (Pathao / Steadfast / RedX):
 *    - When Admin sets order status to 'Packed' or 'Shipped', invoke your server webhook to create
 *      a consignment via Pathao Merchant API, Steadfast Parcel API, or RedX Logistics API and save
 *      the returned `consignment_id` / tracking link onto the Order document.
 *
 * 4. EMAIL & SMS NOTIFICATIONS:
 *    - Trigger SSL Wireless / BulkSMS BD for order confirmation SMS and Resend / SendGrid for invoices.
 */

const SEEDED_ORDERS: Order[] = [
  {
    id: 'DS-240001',
    createdAt: '2026-11-24T09:15:00.000Z',
    status: 'Shipped',
    customer: {
      name: 'Nafisa Rahman',
      phone: '01712345678',
      email: 'nafisa.rahman@example.com',
    },
    address: {
      division: 'Dhaka',
      district: 'Dhaka',
      area: 'Banani',
      fullAddress: 'House 24, Road 11, Flat 4B, Banani, Dhaka 1213',
      deliveryNotes: 'Call before arrival',
    },
    items: [
      {
        productId: INITIAL_PRODUCTS[0].id,
        slug: INITIAL_PRODUCTS[0].slug,
        name: INITIAL_PRODUCTS[0].name,
        price: INITIAL_PRODUCTS[0].price,
        quantity: 1,
        image: INITIAL_PRODUCTS[0].images[0],
      },
      {
        productId: INITIAL_PRODUCTS[5].id,
        slug: INITIAL_PRODUCTS[5].slug,
        name: INITIAL_PRODUCTS[5].name,
        price: INITIAL_PRODUCTS[5].price,
        quantity: 2,
        image: INITIAL_PRODUCTS[5].images[0],
      },
    ],
    subtotal: 3110,
    deliveryCharge: 0,
    discount: 311,
    couponCode: 'DESHI10',
    total: 2799,
    paymentMethod: 'cod',
    paymentStatus: 'Pending',
    expectedDelivery: '1–3 business days (Inside Dhaka)',
  },
  {
    id: 'DS-240002',
    createdAt: '2026-11-26T14:30:00.000Z',
    status: 'Confirmed',
    customer: {
      name: 'Zubair Ahmed',
      phone: '01819876543',
      email: 'zubair.ahmed@example.com',
    },
    address: {
      division: 'Chattogram',
      district: 'Chattogram',
      area: 'Khulshi',
      fullAddress: 'Road 3, South Khulshi, Chattogram',
    },
    items: [
      {
        productId: INITIAL_PRODUCTS[7].id,
        slug: INITIAL_PRODUCTS[7].slug,
        name: INITIAL_PRODUCTS[7].name,
        price: INITIAL_PRODUCTS[7].price,
        quantity: 1,
        image: INITIAL_PRODUCTS[7].images[0],
      },
    ],
    subtotal: 3850,
    deliveryCharge: 0,
    discount: 0,
    total: 3850,
    paymentMethod: 'sslcommerz',
    paymentStatus: 'Paid',
    transactionId: 'SSL-BD-884120',
    expectedDelivery: '3–5 business days (Outside Dhaka)',
  },
];

function readOrders(): Order[] {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(SEEDED_ORDERS));
      return SEEDED_ORDERS;
    }
    const parsed = JSON.parse(raw) as Order[];
    return Array.isArray(parsed) ? parsed : SEEDED_ORDERS;
  } catch {
    return SEEDED_ORDERS;
  }
}

function writeOrders(orders: Order[]): void {
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // Ignore storage error
  }
}

export const orderService = {
  getAllOrders(): Order[] {
    return readOrders().sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  },

  getOrderById(orderId: string): Order | undefined {
    const target = orderId.trim().toUpperCase();
    return readOrders().find((o) => o.id.toUpperCase() === target);
  },

  trackOrder(orderId: string, phone: string): Order | undefined {
    const targetId = orderId.trim().toUpperCase();
    const cleanPhone = normalizeBDPhone(phone);
    return readOrders().find(
      (o) =>
        o.id.toUpperCase() === targetId &&
        normalizeBDPhone(o.customer.phone) === cleanPhone
    );
  },

  getOrdersByUser(user: { id: string; phone?: string; email?: string }): Order[] {
    const orders = this.getAllOrders();
    return orders.filter((o) => {
      if (o.userId && o.userId === user.id) return true;
      if (user.phone && normalizeBDPhone(o.customer.phone) === normalizeBDPhone(user.phone)) {
        return true;
      }
      if (user.email && o.customer.email?.toLowerCase() === user.email.toLowerCase()) {
        return true;
      }
      return false;
    });
  },

  createOrder(
    payload: Omit<Order, 'id' | 'createdAt' | 'status'> & { status?: OrderStatus }
  ): Order {
    const existing = readOrders();
    const id = generateOrderId(existing.length);
    const newOrder: Order = {
      ...payload,
      id,
      createdAt: new Date().toISOString(),
      status: payload.status ?? 'Placed',
    };
    const next = [newOrder, ...existing];
    writeOrders(next);

    // Update product stock levels in local catalog
    productService.decrementStock(
      newOrder.items.map((i) => ({ productId: i.productId, quantity: i.quantity }))
    );

    return newOrder;
  },

  updateOrderStatus(orderId: string, status: OrderStatus): Order | null {
    const existing = readOrders();
    const idx = existing.findIndex((o) => o.id === orderId);
    if (idx === -1) return null;
    const updated: Order = {
      ...existing[idx],
      status,
      paymentStatus: status === 'Delivered' ? 'Paid' : existing[idx].paymentStatus,
    };
    existing[idx] = updated;
    writeOrders(existing);
    return updated;
  },
};
