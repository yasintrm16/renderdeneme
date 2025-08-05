 import mongoose  from "mongoose";

 const ogrencilerSchema = new mongoose.Schema(
    {
        name:{
            type:String,
            required:true,
        },
        surname:{
            type:String,
            require:true,
        },
    },
    {timestamps:true}
 )

 const Note = mongoose.model("Ogreciler",ogrencilerSchema)

 export default Note