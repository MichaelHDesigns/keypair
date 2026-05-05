export interface KeypairFile {
  username: string;
  publicKey: JsonWebKey;
  privateKey: JsonWebKey;
  createdAt: string;
}

export async function generateKeypair(username: string): Promise<KeypairFile> {
  const keypair = await window.crypto.subtle.generateKey(
    { name: "ECDSA", namedCurve: "P-256" },
    true,
    ["sign", "verify"]
  );

  const [publicKey, privateKey] = await Promise.all([
    window.crypto.subtle.exportKey("jwk", keypair.publicKey),
    window.crypto.subtle.exportKey("jwk", keypair.privateKey),
  ]);

  return {
    username,
    publicKey,
    privateKey,
    createdAt: new Date().toISOString(),
  };
}

export function downloadKeypairFile(data: KeypairFile): void {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `vaultpass-${data.username}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export async function validateKeypairFile(file: File): Promise<KeypairFile> {
  const text = await file.text();
  const data = JSON.parse(text) as KeypairFile;

  if (!data.username || !data.publicKey || !data.privateKey || !data.createdAt) {
    throw new Error("Invalid keypair file — missing required fields.");
  }

  // Validate the keys are real and usable
  await Promise.all([
    window.crypto.subtle.importKey(
      "jwk",
      data.publicKey,
      { name: "ECDSA", namedCurve: "P-256" },
      false,
      ["verify"]
    ),
    window.crypto.subtle.importKey(
      "jwk",
      data.privateKey,
      { name: "ECDSA", namedCurve: "P-256" },
      false,
      ["sign"]
    ),
  ]);

  return data;
}

export function getKeyFingerprint(publicKey: JsonWebKey): string {
  const x = publicKey.x ?? "";
  const y = publicKey.y ?? "";
  const raw = x + y;
  // Show segments of the raw base64 as a readable fingerprint
  const clean = raw.replace(/[^A-Za-z0-9]/g, "");
  return [0, 8, 16, 24].map((i) => clean.slice(i, i + 8).toUpperCase()).join(":");
}
