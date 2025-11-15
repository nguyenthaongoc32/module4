import mongoose from "mongoose";

const coinSchema = new mongoose.Schema({
    rank: Number,
    name: String,
    symbol: String,
    price: Number,
    change24h: Number,
    high24h: Number,
    low24h: Number,
    history: [Number],
    icon: String
})

const CoinModel = mongoose.model("Coin",coinSchema)

export default CoinModel