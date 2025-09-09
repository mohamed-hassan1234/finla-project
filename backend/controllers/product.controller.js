import Product from "../models/product.model.js";

// CREATE product
export const createProduct = async (req, res) => {
  try {
    const { name, price, desc, quantity } = req.body;

    const newData = new Product({
      name,
      price,
      desc,
      quantity,
      pImage: req.file ? req.file.filename : null,
    });

    await newData.save();
    res.status(201).json(newData);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "Server error" });
  }
};

// UPDATE product - FIXED VERSION
// UPDATE product - RECOMMENDED VERSION
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    // Update fields
    if (req.body.name !== undefined) product.name = req.body.name;
    if (req.body.price !== undefined) product.price = req.body.price;
    if (req.body.desc !== undefined) product.desc = req.body.desc;
    if (req.body.quantity !== undefined) product.quantity = req.body.quantity;
    
    if (req.file) product.pImage = req.file.filename;

    await product.save(); // This will trigger pre-save hook and auto-update status
    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
// GET ALL products
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// GET SINGLE product
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// UPDATE product
// export const updateProduct = async (req, res) => {
//   try {
//     const updates = {
//       name: req.body.name,
//       price: req.body.price,
//       desc: req.body.desc,
//       quantity: req.body.quantity,
//       // REMOVE status - let the hook handle it
//     };

//     if (req.file) updates.pImage = req.file.filename;

//     const product = await Product.findOneAndUpdate(
//       { _id: req.params.id },
//       updates,
//       { new: true, runValidators: true }
//     );

//     if (!product) return res.status(404).json({ message: "Product not found" });
//     res.json(product);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// DELETE product
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
