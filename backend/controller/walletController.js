import WalletModel from "../model/walletModel.js";
import UserModel from "../model/userModel.js";



export const getWallet = async (req, res) => {
    try {
      const userId = req.user.id;
  
      const user = await UserModel.findById(userId).select("walletBalance");
      if (!user) return res.status(404).json({ message: "User not found" });
      let wallet = await WalletModel.findOne({ userId });

      if (!wallet) {
        wallet = await WalletModel.create({ userId, transactions: [] });
      }
      
      res.json({
        balance: user.walletBalance,
        transactions: wallet.transactions || [],
      });
      
      const totalDeposited = wallet.transactions
        .filter(t => t.action === "Deposited")
        .reduce((s, t) => s + t.amount, 0);
  
      const totalWithdrawals = wallet.transactions
        .filter(t => t.action === "Withdrawn")
        .reduce((s, t) => s + t.amount, 0);
  
      res.json({
        balance: user.walletBalance,
        totalDeposited,
        totalWithdrawals,
        transactionHistory: wallet.transactions.sort((a, b) => b.date - a.date)
      });
  
    } catch (e) {
      res.status(500).json({ message: e.message });
    }
  };

  export const depositMoney = async (req, res) => {
    try {
      const userId = req.user.id;
      const { amount } = req.body;
  
      if (!amount || amount <= 0)
        return res.status(400).json({ message: "Invalid amount" });
  
      const user = await UserModel.findById(userId);
      if (!user) return res.status(404).json({ message: "User not found" });
  
      user.walletBalance += amount;
      await user.save();
  
      let wallet = await WalletModel.findOne({ userId });
      if (!wallet) wallet = await WalletModel.create({ userId });
  
      wallet.transactions.push({
        action: "Deposited",
        amount,
        status: "Successful"
      });
  
      await wallet.save();
  
      res.json({ message: "Deposit successful", balance: user.walletBalance });
  
    } catch (e) {
      res.status(500).json({ message: e.message });
    }
  };
  
  export const withdrawMoney = async (req, res) => {
    try {
      const userId = req.user.id;
      const { amount } = req.body;
  
      const user = await UserModel.findById(userId);
      if (!user) return res.status(404).json({ message: "User not found" });
  
      if (user.walletBalance < amount)
        return res.status(400).json({ message: "Insufficient funds" });
  
      user.walletBalance -= amount;
      await user.save();
  
      let wallet = await WalletModel.findOne({ userId });
      if (!wallet) wallet = await WalletModel.create({ userId });
  
      wallet.transactions.push({
        action: "Withdrawn",
        amount,
        status: "Successful"
      });
  
      await wallet.save();
  
      res.json({ message: "Withdraw successful", balance: user.walletBalance });
  
    } catch (e) {
      res.status(500).json({ message: e.message });
    }
  };
  