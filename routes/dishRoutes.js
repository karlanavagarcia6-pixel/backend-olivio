import express from "express";
import { getDishes, createDish, updateDish, deleteDish } from "../controllers/dishController.js";

const router = express.Router();

router.get("/", getDishes);
router.post("/", createDish);
router.put("/:id", updateDish);
router.delete("/:id", deleteDish);

export default router;

