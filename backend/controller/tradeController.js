import UserModel from "../model/userModel.js";
import TradeModel from "../model/tradeModel.js";
import TradeConfigModel from "../model/tradeConfig.js";

export const getTradingConfig = async(req,res) =>{
    try{
        const config = await TradeConfigModel.findOne({userId : req.user.id});
        if(!config) {
            config = await TradeConfigModel.create({userId: req.user.id})
        }
        res.status(200).json({
            success : true,
            data : config
        })
    }catch(err){
        res.status(500).json({ message: err.message });
    }
}

export const updateTradingConfig = async(req,res) =>{
    try{
        const updates = req.body;
        const config = await TradeConfigModel.findByIdAndUpdate({
            userId : req.user.id
        },
        updates,
        {new:true , runValidators: true})
        res.status(200).json({ success: true, data: config });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
  };


  export const getTrades = async(req,res) =>{
    try{
        const trades = await TradeModel.find({userId: req.user.id})
        .sort({createAt: -1})
        .limit(50)
        res.status(200).json({ success: true, data: trades });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
  };


  export const toggleTrading = async(req,res)=>{
    try{
        const {tradingActive} = req.body;
        const config = await TradeConfigModel.findOne({userId: req.user.id})
        if (!config) return res.status(404).json({ success: false, message: "Config not found" });

        config.tradingActive = tradingActive;
        await config.save();
    
        res.status(200).json({
          success: true,
          message: `Trading ${tradingActive ? "started" : "stopped"} successfully`,
          data: config
        });
      } catch (err) {
        res.status(500).json({ message: err.message });
      }
    };
    export const createTrade = async (req, res) => {
      try {
        const { symbol, side, type, quantity, price } = req.body;
    
        if (!symbol || !side || !quantity || !price) {
          return res.status(400).json({ message: "Missing required fields" });
        }
    
        const user = await UserModel.findById(req.user.id);
        if (!user) return res.status(404).json({ message: "User not found" });
    
        const totalAmount = quantity * price;
    
        
        if (side === "BUY") {
          const totalCost = totalAmount * 1.002;
    
          if (user.walletBalance < totalCost) {
            return res.status(400).json({ message: "Insufficient USD balance" });
          }
          user.walletBalance -= totalCost;
        }
    
       
        if (side === "SELL") {
     
          const trades = await TradeModel.find({
            userId: req.user.id,
            symbol: "BTC",
            status: "FILLED",
          });
    
          const btcHolding = trades.reduce((acc, t) => {
            return t.side === "BUY" ? acc + t.quantity : acc - t.quantity;
          }, 0);
    
        
          if (btcHolding < quantity) {
            return res.status(400).json({ message: "Insufficient BTC balance" });
          }
    
          const totalReceive = totalAmount * 0.998;
          user.walletBalance += totalReceive;
        }
    
        await user.save();
    
        const trade = await TradeModel.create({
          userId: user._id,
          symbol,
          side,
          type,
          quantity,
          price,
          executedPrice: price,
          status: "FILLED",
          entryTime: new Date(),
          paperTrade: user.paperTradingMode,
          fees: totalAmount * 0.002,
        });
    
        res.status(200).json({
          success: true,
          data: trade,
          walletBalance: user.walletBalance,
        });
    
      } catch (err) {
        console.error("Create trade error:", err);
        res.status(500).json({ message: err.message });
      }
    };
    