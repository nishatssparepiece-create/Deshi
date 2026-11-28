import type { User } from '../types';

const CURRENT_USER_KEY = 'deshi_current_user_v1';
const USERS_LIST_KEY = 'deshi_users_v1';

/**
 * AUTH SERVICE (Demo localStorage implementation)
 *
 * FIREBASE AUTH PLUG-IN POINT:
 * Replace these methods with Firebase Authentication SDK:
 *   - Email/Password: signInWithEmailAndPassword / createUserWithEmailAndPassword
 *   - Phone OTP (Bangladesh +880): signInWithPhoneNumber(auth, phone, recaptchaVerifier)
 *   - Google Sign-In: signInWithPopup(auth, new GoogleAuthProvider())
 *   - Session observer: onAuthStateChanged(auth, callback)
 */

export const authService = {
  getCurrentUser(): User | null {
    try {
      const raw = localStorage.getItem(CURRENT_USER_KEY);
      return raw ? (JSON.parse(raw) as User) : null;
    } catch {
      return null;
    }
  },

  signInOrRegister(params: {
    name: string;
    identifier: string; // phone or email
  }): User {
    const isEmail = params.identifier.includes('@');
    const cleanIdentifier = params.identifier.trim();

    let users: User[] = [];
    try {
      const raw = localStorage.getItem(USERS_LIST_KEY);
      users = raw ? (JSON.parse(raw) as User[]) : [];
    } catch {
      users = [];
    }

    const existing = users.find((u) =>
      isEmail
        ? u.email?.toLowerCase() === cleanIdentifier.toLowerCase()
        : u.phone === cleanIdentifier
    );

    const user: User = existing ?? {
      id: `usr-${Date.now().toString(36)}`,
      name: params.name.trim() || 'DESHI Member',
      email: isEmail ? cleanIdentifier : undefined,
      phone: isEmail ? undefined : cleanIdentifier,
      createdAt: new Date().toISOString(),
    };

    if (!existing) {
      users = [user, ...users];
      try {
        localStorage.setItem(USERS_LIST_KEY, JSON.stringify(users));
      } catch {
        // Ignore storage error
      }
    }

    try {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    } catch {
      // Ignore storage error
    }

    return user;
  },

  signOut(): void {
    try {
      localStorage.removeItem(CURRENT_USER_KEY);
    } catch {
      // Ignore
    }
  },
};
