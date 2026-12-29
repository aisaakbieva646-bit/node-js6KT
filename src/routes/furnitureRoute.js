import { Router } from "express";
import auth from "../middleware/auth.js";
import furnitureController from "../controllers/furnitureController.js";

const furnitureRouter = Router();

furnitureRouter.get("/", furnitureController.GetAllFurniture);
furnitureRouter.get("/:id", furnitureController.GetFurnitureById);

furnitureRouter.post("/", auth.authUser, furnitureController.CreateFurniture);
furnitureRouter.patch("/:id", auth.authUser, furnitureController.UpdateFurniture);
furnitureRouter.delete("/:id", auth.authUser, furnitureController.DeleteFurniture);

export default furnitureRouter;
