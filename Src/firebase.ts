import { initializeApp } from 'firebase/app';
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber, type ConfirmationResult } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Public Firebase Web App config supplied by the Apna Bazaar project owner.
// Security must be enforced with Firebase Authentication, Firestore/Storage Rules and App Check.
const config = {
  apiKey: 'AIzaSyCmacJuQIRUl0Tg6WKn8zq1mL1c4RnrEI',
  authDomain: 'apna-bazar-dobian-swabi.firebaseapp.com',
  projectId: 'apna-bazar-dobian-swabi',
  storageBucket: 'apna-bazar-dobian-swabi.firebasestorage.app',
  messagingSenderId: '872007746780',
  appId: '1:872007746780:web:a7da329211a36670582019',
  measurementId: 'G-PBTD2GB2YF',
};

export const firebaseConfigured = true;
const app = initializeApp(config);
export const auth = getAuth(app);
export const db = getFirestore(app);
export let confirmation: ConfirmationResult | null = null;
let verifier: RecaptchaVerifier | null = null;

export async function sendRealOtp(phone: string, containerId: string) {
  // Firebase requires E.164 format. The login form accepts a Pakistani local number.
  const digits = phone.replace(/\D/g, '');
  const e164 = digits.startsWith('92') ? `+${digits}` : digits.startsWith('0') ? `+92${digits.slice(1)}` : `+92${digits}`;
  if (!/^\+92[0-9]{10}$/.test(e164)) throw new Error('Enter a valid Pakistani mobile number.');
  if (verifier) { try { await verifier.clear(); } catch { /* stale verifier */ } verifier = null; }
  verifier = new RecaptchaVerifier(auth, containerId, { size: 'invisible' });
  confirmation = await signInWithPhoneNumber(auth, e164, verifier);
}

export async function verifyRealOtp(code: string) {
  if (!confirmation) throw new Error('Please request an SMS code first.');
  if (!/^\d{6}$/.test(code)) throw new Error('Wrong OTP');
  return confirmation.confirm(code);
}
