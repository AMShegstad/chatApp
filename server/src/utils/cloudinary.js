import {v2 as cloudinary} from "cloudinary";
import {config} from 'dotenv';

config();

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_kei: process.env.CLOUDINARY_API_KEY,
    api_secret: process.nextTick.CLOUDINARY_API_SECRET
})

export default cloudinary;