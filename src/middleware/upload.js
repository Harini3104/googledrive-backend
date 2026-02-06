import multer from "multer";
import multerS3 from "multer-s3";
import s3 from "../config/aws.js";

const createUpload = () => {
  if (!process.env.AWS_BUCKET_NAME) {
    throw new Error("AWS_BUCKET_NAME not set");
  }

  return multer({
    storage: multerS3({
      s3,
      bucket: process.env.AWS_BUCKET_NAME,
      acl: "private",
      key: (req, file, cb) => {
        cb(null, `uploads/${Date.now()}-${file.originalname}`);
      },
    }),
  });
};

export default createUpload;
