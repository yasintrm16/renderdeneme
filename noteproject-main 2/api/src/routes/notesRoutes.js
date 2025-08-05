import express from "express";
import {
  createNote,
  deleteNote,
  getAllNotes,
  getNoteById,
  updateNote,
} from "../controllers/notesController.js";
import upload from "../middleware/multer.js";
import rateLimiter from "../middleware/rateLimiter.js"; // Middleware'ı burada da import edin

const router = express.Router();

// Bu rotada limit yok
router.get("/", getAllNotes);
router.get("/:id", getNoteById);

// GÜNCELLEME: Sadece not oluşturma, güncelleme ve silme işlemlerine limit koyduk
router.post("/", rateLimiter, upload.single("image"), createNote);
router.put("/:id", rateLimiter, upload.single("image"), updateNote);
router.delete("/:id", rateLimiter, deleteNote);

export default router;