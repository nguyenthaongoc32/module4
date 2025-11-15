import CoinModel from "../model/coinModel.js";

export const getCoins = async(req,res) => {
    try{
        const coins = await CoinModel.find().sort({rank:1})
        res.json(coins)
    }catch(err){
        res.status(500).json({ message: err.message });
    }
}

export const addCoin = async (req, res) => {
    const { rank, name, symbol, price, change24h, high24h, low24h, history, icon } = req.body;
  
    try {
      const newCoin = new CoinModel({
        rank,
        name,
        symbol,
        price,
        change24h,
        high24h,
        low24h,
        history: history || [],
        icon: icon || "",
      });
  
      const savedCoin = await newCoin.save();
      res.status(201).json(savedCoin);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };