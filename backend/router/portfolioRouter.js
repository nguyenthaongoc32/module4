import express from "express";
import {
    getPortfolio,
  addPortfolioCoin,
  updatePortfolioCoin,
  deletePortfolioCoin,

} from "../controller/portfolioController.js";
import {authMiddleware} from "../middleware/checkAuth.js"
const router = express.Router();

router.get("/", authMiddleware, getPortfolio);
router.post("/add", authMiddleware, addPortfolioCoin);
router.put("/:coinId", authMiddleware, updatePortfolioCoin);
router.delete("/:coinId", authMiddleware, deletePortfolioCoin);



export default router;
