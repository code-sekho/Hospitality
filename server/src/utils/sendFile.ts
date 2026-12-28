import { imagekit } from "../services/imagekit.service.js";

export async function sendFile(
    file: Buffer,
    fileName: string
) {
    return await imagekit.upload({
        file,
        fileName,
        folder: "/Hospitality"
    });
}