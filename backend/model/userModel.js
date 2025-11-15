import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ["admin", "user", "trader"],
    default: "user",
  },
  isActive: {
    type: Boolean,
    default: true,
  },

  // Trading Settings
  enabledCoins: {
    type: [String],
    default: ['BTC', 'ETH']
  },
  tradingActive: {
    type: Boolean,
    default: false
  },
  paperTradingMode: {
    type: Boolean,
    default: true
  },
  //Wallet
  walletBalance: {
    type: Number,
    default: 0,
  },
  btcBalance: { type: Number, default: 0 },
  ethBalance: { type: Number, default: 0 },
  //Total Stats
  totalTrades: {
    type: Number,
    default: 0,
  },
  totalPnL: {
    type: Number,
    default: 0,
  },
  winningTrades: {
    type: Number,
    default: 0,
  },
  lastTradeDate: Date,

  resetPasswordToken: String,
  resetPasswordExpires: Date,

  },
  {
    timestamps: true,
  }
);
const UserModel = mongoose.model("User", userSchema)


export default UserModel