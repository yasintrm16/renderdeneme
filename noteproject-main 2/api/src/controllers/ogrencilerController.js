import Ogrenciler from "../models/Ogrenciler.js"

// Dosya yüklemelerini yönetmek için multer gibi bir middleware'e ihtiyacınız olacak.
// Bu kod, `req.file` nesnesinin multer tarafından sağlandığını varsayar.

export async function getAllNotes(_, res) {
    try {
        const notes = await Ogrenciler.find().sort({createdAt:-1})
        res.status(200).json(notes)
    } catch (error) {
        console.error("Error in getAllNotes controller", error)
        res.status(500).json({ message: "Internal server error" })
    }
}
export async function getNoteById(req,res){
    try{
        const note = await Ogrenciler.findById(req.params.id)
        if(!note) return res.status(404).json({message:"note not foun!"})
            res.json(note)
    }catch(error){
        console.error("error in getAlNotes controller",error);
        res.status(500).json({message:"Internal server error"})        
    }
}
export async function createNote(req, res) {
    try {
        const {title,subtitle,content} = req.body
        // YENİ EKLENDİ: req.file varsa resim yolunu al
        const image = req.file ? req.file.path : null;

        // GÜNCELLENDİ: 'image' alanı modele eklendi
        const note = new Ogrenciler({title,subtitle,content, image})
        const savedNote = await note.save()
        res.status(201).json(savedNote)
    } catch (error) {
        console.error("Error in createNote controller", error)
        res.status(500).json({ message: "Internal server error" })
    }

}
export async function updateNote(req, res) {
    try{
        const {title,subtitle,content} = req.body
        const updateData = { title, subtitle, content };

        // YENİ EKLENDİ: Yeni bir resim yüklenmişse güncelleme verisine ekle
        if (req.file) {
            updateData.image = req.file.path;
        }

        const updatedNote = await Ogrenciler.findByIdAndUpdate( // Değişken adı düzeltildi
            req.params.id,
            updateData, // GÜNCELLENDİ
            {
                new:true,
            }
        )
        if(!updatedNote) return res.status(404).json({message:"note not found"}) // Değişken adı düzeltildi
            res.status(200).json({message:"Note updated successfully"})        
    }catch(error){
        console.error("eror in updateNote controller",error)
        res.status(500).json({message:"internal server error"})

    }
}
export async function deleteNote(req, res) {
    try{
        const deletedNote = await Ogrenciler.findByIdAndDelete(req.params.id)
        if(!deletedNote) return res.status(404).json({message:"Note not found"})
            res.status(200).json({message:"Note deleted successfully"})

    } catch(error){
        console.error("Error in deleteNote controlller",error)
        res.status(500).json({message:"Internal server error"})
    }
}