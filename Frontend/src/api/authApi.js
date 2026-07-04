// Auth data-access layer (the "backend seam" for accounts).
//
// Same pattern as recipesApi.js: components/context talk ONLY to these
// functions. Today they are backed by AsyncStorage (a local, on-device user
// store); swapping to a real backend means changing only the bodies here.
//
// NOTE: Passwords are lightly hashed for local storage only. This is a mock —
// real security must come from the backend later (HTTPS + proper hashing).

import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_CONFIG } from './config';

const USERS_KEY = '@my_recipe_box/users';
const SESSION_KEY = '@my_recipe_box/session';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const normalizeEmail = (email) => email.trim().toLowerCase();

const genId = () =>
  'u_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

// Tiny non-cryptographic hash so we never persist raw passwords in the mock.
function hashPassword(password) {
  let h = 5381;
  for (let i = 0; i < password.length; i++) {
    h = (h * 33) ^ password.charCodeAt(i);
  }
  return 'h' + (h >>> 0).toString(36);
}

async function readUsers() {
  const raw = await AsyncStorage.getItem(USERS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function writeUsers(users) {
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Strip the password hash before returning a user to the app.
function toPublicUser(user) {
  if (!user) return null;
  const { passwordHash, ...safe } = user;
  return safe;
}

// --- Public API ------------------------------------------------------------

export async function register({ name, email, password }) {
  if (!API_CONFIG.useMock) {
    const res = await fetch(`${API_CONFIG.baseUrl}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });
    if (!res.ok) throw new Error('Registration failed');
    const user = await res.json();
    // Store the JWT token from the backend so /auth/me can identify us later.
    if (user.token) await AsyncStorage.setItem(SESSION_KEY, user.token);
    return user;
  }

  await wait(API_CONFIG.mockLatency);
  const users = await readUsers();
  const cleanEmail = normalizeEmail(email);

  if (users.some((u) => u.email === cleanEmail)) {
    throw new Error('An account with this email already exists.');
  }

  const user = {
    id: genId(),
    name: name.trim(),
    email: cleanEmail,
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(),
  };
  await writeUsers([...users, user]);
  await AsyncStorage.setItem(SESSION_KEY, user.id); // auto sign-in after register
  return toPublicUser(user);
}

export async function login({ email, password }) {
  if (!API_CONFIG.useMock) {
    const res = await fetch(`${API_CONFIG.baseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) throw new Error('Invalid email or password.');
    const user = await res.json();
    // Store the JWT token from the backend so /auth/me can identify us later.
    if (user.token) await AsyncStorage.setItem(SESSION_KEY, user.token);
    return user;
  }

  await wait(API_CONFIG.mockLatency);
  const users = await readUsers();
  const cleanEmail = normalizeEmail(email);
  const user = users.find((u) => u.email === cleanEmail);

  // Only the right credentials are accepted.
  if (!user) throw new Error('No account found with this email.');
  if (user.passwordHash !== hashPassword(password)) {
    throw new Error('Incorrect password. Please try again.');
  }

  await AsyncStorage.setItem(SESSION_KEY, user.id);
  return toPublicUser(user);
}

// Returns the currently signed-in user, or null.
export async function getCurrentUser() {
  if (!API_CONFIG.useMock) {
    const token = await AsyncStorage.getItem(SESSION_KEY);
    if (!token) return null;
    const res = await fetch(`${API_CONFIG.baseUrl}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return null;
    return res.json();
  }

  const id = await AsyncStorage.getItem(SESSION_KEY);
  if (!id) return null;
  const users = await readUsers();
  return toPublicUser(users.find((u) => u.id === id));
}

export async function logout() {
  await AsyncStorage.removeItem(SESSION_KEY);
}
