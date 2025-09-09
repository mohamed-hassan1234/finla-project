import express from "express";
import dotenv from "dotenv";
import connecDb from "./config/db.js";
import Productrouter from "./routes/product.routes.js";
import path from "path"
import cors from "cors"
dotenv.config();
const app = express();

app.use(express.json())
app.use(cors())
connecDb()


app.use(Productrouter)
app.use("/uploads", express.static(path.join(path.resolve(), "uploads")));


app.listen(process.env.PORT, () => {
  console.log(`the server is runing ${process.env.PORT}`);
});
