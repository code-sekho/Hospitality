import ImageKit from "imagekit";
import { config } from "../config/config.js";

 export const imagekit = new ImageKit({
    publicKey:config.IMAGEKIT_PUBLIC_KEY as string ,
    privateKey:config.IMAGEKIT_PRIVATE_KEY as string ,
    urlEndpoint:config.IMAGEKIT_URL_ENDPOINT as string
});