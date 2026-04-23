import Review from "../models/review.js";

export const getReviews = async (req, res) => {
  const reviews = await Review.find();
  res.json(reviews);
};

export const createReview = async (req, res) => {
  const review = new Review(req.body);
  await review.save();
  res.json(review);
};

export const updateReview = async (req, res) => {
  const review = await Review.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(review);
};

export const deleteReview = async (req, res) => {
  await Review.findByIdAndDelete(req.params.id);
  res.json({ message: "Review eliminado" });
};