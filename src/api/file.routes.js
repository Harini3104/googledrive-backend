import express from "express";
import createUpload from "../middleware/upload.js";

const router = express.Router();

router.post("/upload", (req, res) => {
  const upload = createUpload();

  upload.single("file")(req, res, (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({
      message: "File uploaded successfully",
      key: req.file.key,
    });
  });
});

export default router;
