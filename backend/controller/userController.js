import UserModel from "../model/userModel.js"
import TradeModel from "../model/tradeModel.js"

export const getDashboard = async (req, res, next) => {
    try {
      const user = await UserModel.findById(req.user.id);
  
      const recentTrades = await Trade.find({ userId: req.user.id })
        .sort({ createdAt: -1 })
        .limit(10);
  
      const today = new Date();
      today.setHours(0, 0, 0, 0);
  
      const todayPnL = await TradeModel.aggregate([
        { $match: { userId: user._id, status: "FILLED", createdAt: { $gte: today } } },
        { $group: { _id: null, totalPnL: { $sum: "$pnl" } } },
      ]);
  
      const activeTrades = await TradeModel.find({ userId: user._id, status: "PENDING" });
  
      res.status(200).json({
        success: true,
        data: {
          user: {
            fullName: user.fullName,
            email: user.email,
            walletBalance: user.walletBalance,
          },
          recentTrades,
          todayPnL: todayPnL[0]?.totalPnL || 0,
          activeTrades,
          stats: {
            totalTrades: user.totalTrades,
            winningTrades: user.winningTrades,
            totalPnL: user.totalPnL,
            winRate: user.totalTrades > 0 ? (user.winningTrades / user.totalTrades) * 100 : 0,
          },
        },
      });
    } catch (error) {
      next(error);
    }
  };

  export const getUserProfile = async(req,res) => {
    try{
        const user = await UserModel.findById(req.user.id)
        if(!user) return res.status(404).json({
            message:"User not found"
        })
        res.json(user)
    }catch (err) {
        res.status(500).json({ message: err.message });
    }
  }

  export const updateUserProfile = async(req,res) => {
    try{
        const {fullName , email } = req.body;
        const user = await UserModel.findByIdAndUpdate(
            req.user.id,
            {fullName ,email},
            {new: true , runValidators: true}
        )
        res.status(200).json({
            success:true,
            user
        })
    }catch(error) {
        res.status(500).json({ message: error.message });
    }
  }

  export const getSetting = async(req,res) => {
    try{
    const user = await UserModel.findById(req.user.id);
    res.status(200).json({
        success:true,
        data:{
            enabledCoins:user.enabledCoins,
            tradingActive:user.tradingActive,
            paperTradingMode: user.paperTradingMode
        }
    })}catch(err){
        res.status(500).json({ message: err.message });
    }
  }

  export const updateSettings = async(req,res) => {
    try{
        const {enabledCoins , tradingActive , paperTradingMode}= req.body;
    
    const user = await UserModel.findByIdAndUpdate(
        req.user.id,
        {enabledCoins,tradingActive,paperTradingMode},
        {new:true}
        );

        res.status(200).json({ success: true, user });
      } catch (err) {
        res.status(500).json({ message: err.message });
      }
    };

   export const getTrades = async (req, res, next) => {
        try {
          const page = parseInt(req.query.page) || 1;
          const limit = parseInt(req.query.limit) || 20;
          const skip = (page - 1) * limit;
      
          const { status, symbol } = req.query;
          const filter = { userId: req.user.id };
          if (status) filter.status = status;
          if (symbol) filter.symbol = symbol;
      
          const trades = await TradeModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit);
          const total = await TradeModel.countDocuments(filter);
      
          res.status(200).json({
            success: true,
            data: {
              trades,
              pagination: { page, limit, total, pages: Math.ceil(total / limit) },
            },
          });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
      };

;
      
      export const getWallet = async (req, res) => {
        try {
          const userId = req.user.id; 
      
          
          const user = await UserModel.findById(userId).select("walletBalance");
          if (!user) {
            return res.status(404).json({ message: "User not found" });
          }
      
          
          const trades = await TradeModel.find({
            userId,
            symbol: "BTC",
            status: "FILLED",
          });
      
    
          const btc = trades.reduce((acc, t) => {
            return t.side === "BUY" ? acc + t.quantity : acc - t.quantity;
          }, 0);
      
                res.status(200).json({
            usd: user.walletBalance,
            btc: btc > 0 ? btc : 0, 
          });
        } catch (err) {
          console.error(err);
          res.status(500).json({ message: err.message });
        }
      };
      