import mongoose from "mongoose";

const tradeConfigSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    enabledCoins: { type: [String], default: ['BTC','ETH'] },
    tradingActive: { type: Boolean, default: false },
    paperTradingMode: { type: Boolean, default: true },
    dailyLossLimit: { type: Number, default: 1000 },
    maxTradeSize: { type: Number, default: 0.1 },
    stopLoss: { type: Number, default: 0.02 }, 
    takeProfit: { type: Number, default: 0.04 }, 
  }, { timestamps: true });


  const TradeConfigModel = mongoose.model("TradeConfig",tradeConfigSchema)
  export default TradeConfigModel