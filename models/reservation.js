import mongoose from "mongoose";

const reservationSchema = new mongoose.Schema({
  user: String,
  date: Date,
  people: Number,
});

export default mongoose.model("Reservation", reservationSchema);