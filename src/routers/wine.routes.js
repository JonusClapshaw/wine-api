import { Router } from "express";

import * as wineController from "../controllers/wine.controller.js";

const router = Router();

//add wines
router.get("/wines", wineController.getAllWines);

// get wine by id
router.get("/wines/:id", wineController.getWineByID);

router.post("/wines", wineController.createWine);

router.put("/wines/:id", wineController.updateWine);

router.delete("/wines/:id", wineController.deleteWine);

export default router;