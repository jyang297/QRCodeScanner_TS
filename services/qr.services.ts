import { BrowerQRCodeReader} from "zxing/library"
import { readFileSync } from "fs";
import type { QRResponse} from "../types/qr";

export class QRService {
    private reader = new BrowerQRCodeReader();

    async decode(filePath: string): Promise<QRResponse> {
        try {
            const buffer = readFilesSync(filePath);

            const result = await this.reader.decodeFromImage(undefined, buffer);

            return {
                text: result.getText(),
                rawBytes: result.getRawBytes()
            };
        } catch (error) {
            return {
                error: "Failed to decode QR code",
                detail: error
            };
        }
    }
}

export const qrService = new QRService();
