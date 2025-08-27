export function decodeBase64ToTypedArray(base64: string, dtype: string): number[] {
  const binaryStr = atob(base64);
  const len = binaryStr.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryStr.charCodeAt(i);
  }

  switch (dtype) {
    case "i2":
      return Array.from(new Int16Array(bytes.buffer));
    case "i4":
      return Array.from(new Int32Array(bytes.buffer));
    case "f4":
      return Array.from(new Float32Array(bytes.buffer));
    case "f8":
      return Array.from(new Float64Array(bytes.buffer));
    default:
      return Array.from(bytes); // fallback на байты
  }
}
