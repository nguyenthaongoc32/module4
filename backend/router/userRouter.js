import express from "express"
import {authMiddleware} from "../middleware/checkAuth.js"
import {getDashboard,getSetting,getTrades,getUserProfile,getWallet,updateSettings,updateUserProfile}from "../controller/userController.js"
const Router  = express.Router()

Router.route("/dashboard").get(authMiddleware,getDashboard)
Router.route("/profile").put(authMiddleware,updateUserProfile)
Router.route("/setting").get(authMiddleware,getSetting)
Router.route("/getTrades").get(authMiddleware,getTrades)
Router.route("/profile").get(authMiddleware,getUserProfile)
Router.route("/update").put(authMiddleware,updateSettings)

Router.route("/wallet").get(authMiddleware,getWallet)
export default Router