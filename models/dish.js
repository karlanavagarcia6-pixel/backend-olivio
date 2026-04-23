import mongoose from "mongoose";

const dishSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
});

export default mongoose.model("Dish", dishSchema);
