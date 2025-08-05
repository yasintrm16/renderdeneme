import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    // YENİ ALANLAR
    imageUrl: {
      type: String,
      required: true, // Resim eklemek zorunlu değil
    },
    publicId: { // Cloudinary'de resmi silmek için kullanılacak kimlik
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const Note = mongoose.model("Note", noteSchema);

export default Note;