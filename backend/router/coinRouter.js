import express from "express"

import { addCoin, getCoins } from "../controller/coinController.js"

const Router = express.Router()

Router.route("/").get(getCoins);
Router.route("/").post(addCoin);
export default Router