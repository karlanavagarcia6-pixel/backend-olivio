import Dish from "../models/dish.js";

export const getDishes = async (req, res) => {
  const dishes = await Dish.find();
  res.json(dishes);
};

export const createDish = async (req, res) => {
  const dish = new Dish(req.body);
  await dish.save();
  res.json(dish);
};

export const updateDish = async (req, res) => {
  const dish = await Dish.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(dish);
};

export const deleteDish = async (req, res) => {
  await Dish.findByIdAndDelete(req.params.id);
  res.json({ message: "Eliminado" });
};
