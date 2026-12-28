import { imagekit } from "../services/imagekit.service.js";
export async function sendFile(file, fileName) {
    return await imagekit.upload({
        file,
        fileName,
        folder: "/Hospitality"
    });
}
