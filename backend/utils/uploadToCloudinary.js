
import { Readable } from "stream";
import cloudinary from "../config/cloudinary.js";

export const uploadToCloudinary = (buffer) => {
    return new Promise((resolve, reject) => {

        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: "fuel-order-image",
                resource_type: "image"
            },
            (error, result) => {

                if (error) {
                    reject(error);
                }
                else if (!result?.secure_url || !result.public_id) {
                    reject(new Error("Cloudinary did not return an image URL"));
                }
                else {
                    resolve(result);
                }
            }
        );

        Readable.from([buffer]).pipe(uploadStream);

    });
};
