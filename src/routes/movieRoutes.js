import { Router } from "express";
import MovieController from "../controllers/MovieController.js";
import auth from "../middleware/auth.js"

const router = Router();

router.get("/movies", MovieController.Getall)
router.get("/:id", MovieController.GetOne)
router.post("/movies", MovieController.Create)
router.patch("/movies/:id", MovieController.Path)
router.delete("/movies/:id", auth.authUser, MovieController.DeleteMovies)

export default router;