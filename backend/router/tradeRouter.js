import express from "express";
import {authMiddleware} from "../middleware/checkAuth.js"
import {getTradingConfig , getTrades ,updateTradingConfig,toggleTrading, createTrade} from "../controller/tradeController.js"

const Router = express.Router()

Router.route("/config").get(authMiddleware,getTradingConfig)
Router.route("/update").put(authMiddleware,updateTradingConfig)
Router.route("/history").get(authMiddleware,getTrades)
Router.route("/toggle").post(authMiddleware,toggleTrading)
Router.route("/").post(authMiddleware,createTrade)
export default Router