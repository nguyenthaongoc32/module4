import mongoose from "mongoose";

const portfolioSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  coin: { type: mongoose.Schema.Types.ObjectId, ref: "Coin" },
  quantity: { type: Number, default: 0 },
  price: { type: Number, default: 0 },
}, { timestamps: true });

 const PortfolioModel = mongoose.model("Portfolio", portfolioSchema)
export default PortfolioModel