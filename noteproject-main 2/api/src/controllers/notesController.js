import Note from "../models/Note.js";
import { v2 as cloudinary } from "cloudinary";

// ... getAllNotes ve getNoteById fonksiyonlarınız aynı kalabilir ...
export async function getAllNotes(_, res) {
  try {
    const notes = await Note.find().sort({ createdAt: -1 }); 
    res.status(200).json(notes);
  } catch (error) {
    console.error("Error in getAllNotes controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function getNoteById(req, res) {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found!" });
    res.json(note);
  } catch (error) {
    console.error("Error in getNoteById controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}


export async function createNote(req, res) {
  try {
    const { title, content } = req.body;
    const newNoteData = { title, content };

    // Middleware sayesinde req.file objesi oluşacak
    if (req.file) {
      newNoteData.imageUrl = req.file.path; // Cloudinary URL'si
      newNoteData.publicId = req.file.filename; // Silme işlemi için ID
    }

    const note = new Note(newNoteData);
    const savedNote = await note.save();
    res.status(201).json(savedNote);

  } catch (error) {
    console.error("Error in createNote controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function updateNote(req, res) {
  try {
    const { title, content } = req.body;
    const noteToUpdate = await Note.findById(req.params.id);

    if (!noteToUpdate) {
      return res.status(404).json({ message: "Note not found" });
    }

    const updatedData = { title, content };

    // Eğer güncellemede yeni bir resim yüklendiyse
    if (req.file) {
      // Önceki resmi Cloudinary'den sil (varsa)
      if (noteToUpdate.publicId) {
        await cloudinary.uploader.destroy(noteToUpdate.publicId);
      }
      // Yeni resmin bilgilerini ekle
      updatedData.imageUrl = req.file.path;
      updatedData.publicId = req.file.filename;
    }

    const updatedNote = await Note.findByIdAndUpdate(req.params.id, updatedData, { new: true });
    res.status(200).json(updatedNote);

  } catch (error) {
    console.error("Error in updateNote controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function deleteNote(req, res) {
  try {
    const deletedNote = await Note.findByIdAndDelete(req.params.id);
    if (!deletedNote) return res.status(404).json({ message: "Note not found" });

    // Silinen notun resmi varsa, onu da Cloudinary'den sil
    if (deletedNote.publicId) {
      await cloudinary.uploader.destroy(deletedNote.publicId);
    }

    res.status(200).json({ message: "Note deleted successfully!" });
  } catch (error) {
    console.error("Error in deleteNote controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}