import mongoose from "mongoose";

const connecDb = async ()=>{
  await  mongoose.connect(process.env.db_Url).then(()=>{
        console.log("Connected To Database Succefully")
    })
}


export default connecDb