/**
 * Obscura Encryption Module
 *
 * Implements zero-knowledge encryption using Web Crypto API.
 * All encryption happens client-side only.
 *
 * Key Hierarchy:
 * password → PDK (PBKDF2) → decrypts master key → master key encrypts notes
 */

// Constants for cryptographic operations
const PBKDF2_ITERATIONS = 600000;
const SALT_LENGTH = 16;
const IV_LENGTH = 12;
const MASTER_KEY_LENGTH = 32; // 256 bits

export function ensureWebCrypto(): void {
  if (!crypto?.subtle) {
    throw new Error(
      "Web Crypto API is not available. Obscura requires a secure context (HTTPS or localhost) and a modern browser."
    );
  }
}

/**
 * Convert ArrayBuffer to Base64 string
 */
export function arrayBufferToBase64(buffer: ArrayBuffer | ArrayBufferView): string {
  const bytes = new Uint8Array(
    buffer instanceof ArrayBuffer ? buffer : buffer.buffer,
    buffer instanceof ArrayBuffer ? 0 : buffer.byteOffset,
    buffer.byteLength
  );
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

/**
 * Convert Base64 string to ArrayBuffer
 */
export function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

/**
 * Generate a random salt for PBKDF2
 */
export function generateSalt(): string {
  ensureWebCrypto();
  const salt = crypto.getRandomValues(new Uint8Array(SALT_LENGTH));
  return arrayBufferToBase64(salt);
}

/**
 * Generate a random master key
 */
export function generateMasterKey(): Uint8Array {
  return crypto.getRandomValues(new Uint8Array(MASTER_KEY_LENGTH));
}

/**
 * Derive a key from password using PBKDF2
 */
export async function deriveKeyFromPassword(
  password: string,
  salt: string,
): Promise<CryptoKey> {
  ensureWebCrypto();
  const encoder = new TextEncoder();
  const passwordBuffer = encoder.encode(password);
  const saltBuffer = base64ToArrayBuffer(salt);

  // Import password as key material
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    passwordBuffer,
    "PBKDF2",
    false,
    ["deriveBits", "deriveKey"],
  );

  // Derive the password-derived key (PDK)
  const derivedKey = await crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: saltBuffer,
      iterations: PBKDF2_ITERATIONS,
      hash: "SHA-256",
    },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );

  return derivedKey;
}

/**
 * Encrypt the master key with the password-derived key
 */
export async function encryptMasterKey(
  masterKey: Uint8Array,
  pdk: CryptoKey,
): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(IV_LENGTH));

  const encryptedKey = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    pdk,
    masterKey.buffer as ArrayBuffer,
  );

  // Combine IV and encrypted data
  const combined = new Uint8Array(iv.length + encryptedKey.byteLength);
  combined.set(iv);
  combined.set(new Uint8Array(encryptedKey), iv.length);

  return arrayBufferToBase64(combined);
}

/**
 * Decrypt the master key with the password-derived key
 */
export async function decryptMasterKey(
  encryptedMasterKey: string,
  pdk: CryptoKey,
): Promise<Uint8Array> {
  const combined = new Uint8Array(base64ToArrayBuffer(encryptedMasterKey));

  // Extract IV and encrypted data
  const iv = combined.slice(0, IV_LENGTH);
  const encryptedData = combined.slice(IV_LENGTH);

  const decryptedKey = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv },
    pdk,
    encryptedData,
  );

  return new Uint8Array(decryptedKey);
}

/**
 * Import raw master key bytes as a CryptoKey for encryption/decryption
 */
export async function importMasterKey(
  masterKeyBytes: Uint8Array,
): Promise<CryptoKey> {
  ensureWebCrypto();
  return crypto.subtle.importKey(
    "raw",
    masterKeyBytes.buffer as ArrayBuffer,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

/**
 * Encrypt note content using the master key
 */
export async function encryptNote(
  content: string,
  masterKey: CryptoKey,
): Promise<string> {
  ensureWebCrypto();
  const encoder = new TextEncoder();
  const contentBuffer = encoder.encode(content);
  const iv = crypto.getRandomValues(new Uint8Array(IV_LENGTH));

  const encryptedContent = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    masterKey,
    contentBuffer,
  );

  // Combine IV and encrypted data
  const combined = new Uint8Array(iv.length + encryptedContent.byteLength);
  combined.set(iv);
  combined.set(new Uint8Array(encryptedContent), iv.length);

  return arrayBufferToBase64(combined);
}

/**
 * Decrypt note content using the master key
 */
export async function decryptNote(
  encryptedContent: string,
  masterKey: CryptoKey,
): Promise<string> {
  ensureWebCrypto();
  const combined = new Uint8Array(base64ToArrayBuffer(encryptedContent));

  // Extract IV and encrypted data
  const iv = combined.slice(0, IV_LENGTH);
  const encryptedData = combined.slice(IV_LENGTH);

  const decryptedContent = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv },
    masterKey,
    encryptedData,
  );

  const decoder = new TextDecoder();
  return decoder.decode(decryptedContent);
}

/**
 * Generate encryption keys for signup
 * Returns the encrypted master key and salt to store in database
 */
export async function generateEncryptionKeysForSignup(
  password: string,
): Promise<{
  encryptedMasterKey: string;
  salt: string;
  masterKeyBytes: Uint8Array;
}> {
  // Generate random salt
  const salt = generateSalt();

  // Generate random master key
  const masterKeyBytes = generateMasterKey();

  // Derive password-derived key from password
  const pdk = await deriveKeyFromPassword(password, salt);

  // Encrypt master key with PDK
  const encryptedMasterKey = await encryptMasterKey(masterKeyBytes, pdk);

  return {
    encryptedMasterKey,
    salt,
    masterKeyBytes,
  };
}

/**
 * Decrypt master key during login
 */
export async function decryptMasterKeyOnLogin(
  password: string,
  encryptedMasterKey: string,
  salt: string,
): Promise<Uint8Array> {
  // Derive PDK from password
  const pdk = await deriveKeyFromPassword(password, salt);

  // Decrypt master key
  const masterKeyBytes = await decryptMasterKey(encryptedMasterKey, pdk);

  return masterKeyBytes;
}
