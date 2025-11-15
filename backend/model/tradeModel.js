import mongoose from "mongoose";

const tradeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    symbol: { type: String, required: true }, 
    side: { type: String, enum: ["BUY", "SELL"], required: true },
    type: { type: String, enum: ["MARKET", "LIMIT"], default: "MARKET" },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true },
    executedPrice: { type: Number, default: 0 },

    status: {
      type: String,
      enum: ["PENDING", "FILLED", "CANCELLED", "REJECTED"],
      default: "PENDING",
    },
    orderId: { type: String, default: "" },

 
    pnl: { type: Number, default: 0 },
    fees: { type: Number, default: 0 },


    entryTime: Date,
    exitTime: Date,

 
    leverage: { type: Number, default: 1 },
    paperTrade: { type: Boolean, default: false },
  },
  { timestamps: true }
);

tradeSchema.index({ userId: 1, createdAt: -1 });
tradeSchema.index({ userId: 1, status: 1 });

const TradeModel = mongoose.model("Trade", tradeSchema);
export default TradeModel;
