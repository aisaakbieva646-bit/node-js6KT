import { Router } from "express";
import admin from "../middleware/admin.js";
import auth from "../middleware/auth.js";
import categoryController from "../controllers/categoryController.js";

const router = Router();

router.get("/", categoryController.GetAllCategories);


router.post("/", auth.authUser, admin.checkAdmin, categoryController.CreateCategories);
router.patch("/:id", auth.authUser, admin.checkAdmin, categoryController.UpdateCategories);
router.delete("/:id", auth.authUser, admin.checkAdmin, categoryController.DeleteCategories);

export default router;
