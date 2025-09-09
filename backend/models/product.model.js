import mongoose from "mongoose";
import AutoIncrementFactory from "mongoose-sequence";

// Initialize AutoIncrement
const AutoIncrement = AutoIncrementFactory(mongoose);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    desc: { type: String, required: true },
    quantity: { type: Number, required: true },
    status: { 
      type: String, 
      enum: ["available", "out of stock"], 
      default: "available"
    },
    pImage: { type: String, required: true }
  },
  { timestamps: true }
);

// Apply auto increment plugin
productSchema.plugin(AutoIncrement, { inc_field: "product_id" });

// Pre-save hook
productSchema.pre("save", function(next) {
  this.status = this.quantity > 0 ? "available" : "out of stock";
  next();
});

// Pre-findOneAndUpdate hook - FIXED VERSION
productSchema.pre("findOneAndUpdate", function(next) {
  const update = this.getUpdate();
  
  // Check if quantity is being updated
  if (update.quantity !== undefined || (update.$set && update.$set.quantity !== undefined)) {
    const quantity = update.quantity !== undefined ? update.quantity : update.$set.quantity;
    const newStatus = quantity > 0 ? "available" : "out of stock";
    
    // Create or update the $set object
    if (!update.$set) {
      this.setUpdate({
        ...update,
        $set: { status: newStatus }
      });
    } else {
      this.setUpdate({
        ...update,
        $set: {
          ...update.$set,
          status: newStatus
        }
      });
    }
  }
  
  next();
});

// Create model
const Product = mongoose.model("Product", productSchema);

export default Product;