import Reservation from "../models/reservation.js";

export const getReservations = async (req, res) => {
  const reservations = await Reservation.find();
  res.json(reservations);
};

export const createReservation = async (req, res) => {
  const reservation = new Reservation(req.body);
  await reservation.save();
  res.json(reservation);
};

export const updateReservation = async (req, res) => {
  const reservation = await Reservation.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(reservation);
};

export const deleteReservation = async (req, res) => {
  await Reservation.findByIdAndDelete(req.params.id);
  res.json({ message: "Reservación eliminada" });
};