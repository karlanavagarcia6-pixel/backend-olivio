import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
  user: String,
  comment: String,
  rating: Number,
});

export default mongoose.model("Review", reviewSchema);
