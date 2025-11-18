export interface QRDecodeResult {
  text: string;
  rawBytes ?: Unit8ClampedArray; // ZXing's Output
}

export interface QRError {
  error: string;
  detail?: unknown;
}

export type QRDecodeResponse = QRDecodeResult | QRError;

