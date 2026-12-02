
import path from "path";
import multer from "multer";

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {

    const allowed = ['.jpeg', '.png', '.gif', '.jpg', '.webp', '.avif'];

    if (file.mimetype.startsWith("image/") && allowed.includes(path.extname(file.originalname).toLowerCase())) {
        cb(null, true);
    } else {
        cb(new Error('Only JPEG, PNG, GIF, WebP, and AVIF images are allowed'), false);
    }
};

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 2 * 1024 * 1024
    }
});

export default upload;
