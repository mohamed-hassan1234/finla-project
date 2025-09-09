import express from "express";
import uploadImage from "../middleware/uploadImage.js";
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js";

const router = express.Router();

// CREATE
router.post("/create/product", uploadImage.single("img"), createProduct);

// GET ALL
router.get("/products", getAllProducts);

// GET SINGLE
router.get("/product/:id", getProductById);

// UPDATE
router.put("/product/:id", uploadImage.single("img"), updateProduct);

// DELETE
router.delete("/product/:id", deleteProduct);

export default router;
