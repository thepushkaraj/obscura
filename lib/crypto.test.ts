import { describe, it, expect, beforeAll } from 'vitest';
import {
  arrayBufferToBase64,
  base64ToArrayBuffer,
  decryptMasterKey,
  decryptMasterKeyOnLogin,
  decryptNote,
  deriveKeyFromPassword,
  encryptMasterKey,
  encryptNote,
  generateEncryptionKeysForSignup,
  generateMasterKey,
  generateSalt,
  importMasterKey,
} from './crypto';

describe('base64 utilities', () => {
  it('round-trips ArrayBuffer through base64', () => {
    const original = new Uint8Array([0, 127, 255, 42, 99]).buffer;
    const encoded = arrayBufferToBase64(original);
    const decoded = new Uint8Array(base64ToArrayBuffer(encoded));

    expect(decoded).toEqual(new Uint8Array([0, 127, 255, 42, 99]));
  });

  it('round-trips Uint8Array views with byte offsets', () => {
    const buffer = new Uint8Array([9, 8, 7, 6, 5, 4, 3, 2, 1]).buffer;
    const view = new Uint8Array(buffer, 2, 4);
    const encoded = arrayBufferToBase64(view);
    const decoded = new Uint8Array(base64ToArrayBuffer(encoded));

    expect(decoded).toEqual(new Uint8Array([7, 6, 5, 4]));
  });
});

describe('random generation', () => {
  it('generates salts of expected length', () => {
    const salt = generateSalt();
    const bytes = new Uint8Array(base64ToArrayBuffer(salt));

    expect(bytes.byteLength).toBe(16);
  });

  it('generates unique salts', () => {
    expect(generateSalt()).not.toBe(generateSalt());
  });

  it('generates 32-byte master keys', () => {
    expect(generateMasterKey().byteLength).toBe(32);
  });
});

describe('encryption key hierarchy', () => {
  const password = 'test-vault-password';
  let salt: string;
  let masterKeyBytes: Uint8Array;
  let encryptedMasterKey: string;
  let masterKey: CryptoKey;

  beforeAll(async () => {
    const signup = await generateEncryptionKeysForSignup(password);
    salt = signup.salt;
    masterKeyBytes = signup.masterKeyBytes;
    encryptedMasterKey = signup.encryptedMasterKey;
    masterKey = await importMasterKey(masterKeyBytes);
  });

  it('signup produces storable encryption artifacts', () => {
    expect(salt).toBeTruthy();
    expect(encryptedMasterKey).toBeTruthy();
    expect(masterKeyBytes.byteLength).toBe(32);
  });

  it('login decrypts the master key with the correct password', async () => {
    const decrypted = await decryptMasterKeyOnLogin(
      password,
      encryptedMasterKey,
      salt,
    );

    expect(decrypted).toEqual(masterKeyBytes);
  });

  it('rejects login with the wrong password', async () => {
    await expect(
      decryptMasterKeyOnLogin('wrong-password', encryptedMasterKey, salt),
    ).rejects.toThrow();
  });

  it('encrypts and decrypts master key bytes with a derived key', async () => {
    const pdk = await deriveKeyFromPassword(password, salt);
    const encrypted = await encryptMasterKey(masterKeyBytes, pdk);
    const decrypted = await decryptMasterKey(encrypted, pdk);

    expect(decrypted).toEqual(masterKeyBytes);
  });
});

describe('note encryption', () => {
  const content = 'Series A timing — Q3 raise, keep it quiet.';
  let masterKey: CryptoKey;

  beforeAll(async () => {
    const { masterKeyBytes } = await generateEncryptionKeysForSignup('note-password');
    masterKey = await importMasterKey(masterKeyBytes);
  });

  it('round-trips note content', async () => {
    const encrypted = await encryptNote(content, masterKey);
    const decrypted = await decryptNote(encrypted, masterKey);

    expect(decrypted).toBe(content);
  });

  it('uses a fresh IV for each encryption', async () => {
    const first = await encryptNote(content, masterKey);
    const second = await encryptNote(content, masterKey);

    expect(first).not.toBe(second);
    expect(await decryptNote(first, masterKey)).toBe(content);
    expect(await decryptNote(second, masterKey)).toBe(content);
  });

  it('round-trips JSON note payloads', async () => {
    const payload = JSON.stringify({
      blocks: [{ type: 'paragraph', data: { text: 'Hello Obscura' } }],
    });
    const encrypted = await encryptNote(payload, masterKey);

    expect(await decryptNote(encrypted, masterKey)).toBe(payload);
  });
});