import mongoose from "mongoose";


const walletSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },

    transactions: [
      {
        action: { type: String, enum: ["Deposited", "Withdrawn"], required: true },
        amount: { type: Number, required: true },
        status: { type: String, enum: ["Successful", "Failed"], default: "Successful" },
        date: { type: Date, default: Date.now }
      }
    ]
  });

const WalletModel = mongoose.model('Wallet', walletSchema);
export default WalletModel
