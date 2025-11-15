import express from "express"

const router = express.Router();
import { authMiddleware } from "../middleware/checkAuth.js";
import { getWallet,depositMoney ,withdrawMoney} from "../controller/walletController.js";

router.get('/',authMiddleware, getWallet);
router.post('/deposit', authMiddleware,depositMoney);
router.post("/withdraw", authMiddleware, withdrawMoney);
export default router
