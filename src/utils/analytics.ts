import type { Order, Product } from '../types';

/**
 * Analytics Integration Hooks (GA4 & Meta Pixel)
 * Replace window.gtag / window.fbq checks with your live Measurement ID & Pixel ID in index.html.
 */
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackViewItem(product: Product): void {
  if (typeof window === 'undefined') return;
  try {
    // Google Analytics 4: view_item
    window.gtag?.('event', 'view_item', {
      currency: 'BDT',
      value: product.price,
      items: [
        {
          item_id: product.id,
          item_name: product.name,
          item_category: product.category,
          price: product.price,
        },
      ],
    });
    // Meta Pixel: ViewContent
    window.fbq?.('track', 'ViewContent', {
      content_ids: [product.id],
      content_name: product.name,
      content_type: 'product',
      value: product.price,
      currency: 'BDT',
    });
  } catch {
    // Fail silently if analytics blocked
  }
}

export function trackAddToCart(product: Product, quantity: number): void {
  if (typeof window === 'undefined') return;
  try {
    // Google Analytics 4: add_to_cart
    window.gtag?.('event', 'add_to_cart', {
      currency: 'BDT',
      value: product.price * quantity,
      items: [
        {
          item_id: product.id,
          item_name: product.name,
          item_category: product.category,
          price: product.price,
          quantity,
        },
      ],
    });
    // Meta Pixel: AddToCart
    window.fbq?.('track', 'AddToCart', {
      content_ids: [product.id],
      content_name: product.name,
      content_type: 'product',
      value: product.price * quantity,
      currency: 'BDT',
    });
  } catch {
    // Fail silently
  }
}

export function trackBeginCheckout(subtotal: number, itemCount: number): void {
  if (typeof window === 'undefined') return;
  try {
    // Google Analytics 4: begin_checkout
    window.gtag?.('event', 'begin_checkout', {
      currency: 'BDT',
      value: subtotal,
      num_items: itemCount,
    });
    // Meta Pixel: InitiateCheckout
    window.fbq?.('track', 'InitiateCheckout', {
      value: subtotal,
      currency: 'BDT',
      num_items: itemCount,
    });
  } catch {
    // Fail silently
  }
}

export function trackPurchase(order: Order): void {
  if (typeof window === 'undefined') return;
  try {
    // Google Analytics 4: purchase
    window.gtag?.('event', 'purchase', {
      transaction_id: order.id,
      value: order.total,
      shipping: order.deliveryCharge,
      currency: 'BDT',
      items: order.items.map((item) => ({
        item_id: item.productId,
        item_name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
    });
    // Meta Pixel: Purchase
    window.fbq?.('track', 'Purchase', {
      value: order.total,
      currency: 'BDT',
      content_ids: order.items.map((i) => i.productId),
      content_type: 'product',
    });
  } catch {
    // Fail silently
  }
}
