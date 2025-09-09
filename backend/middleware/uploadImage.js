import multer from "multer";

const strogeImage = multer.diskStorage({
    destination: (req,file,cb)=>{
        cb(null,"uploads")
    },
    filename: (req,file,cb)=>{
        cb(null,file.originalname)
    }
})


const uploadImage = multer({
    storage:strogeImage
})

export default uploadImage