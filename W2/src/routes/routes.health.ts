import { Router } from "express";
import { controllerHealth } from "../controllers/controllers.health";

const router = Router();
router.get("/health", controllerHealth);

export default router;