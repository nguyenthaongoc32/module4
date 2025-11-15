import PortfolioModel from "../model/portfolioModel.js";


// GET PORTFOLIO
export const getPortfolio = async (req, res) => {
  const userId = req.user.id;   // Lấy từ JWT

  try {
    const portfolio = await PortfolioModel.find({ user: userId })
      .populate("coin")
      .sort({ createdAt: -1 });

    res.json(portfolio);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ADD COIN
export const addPortfolioCoin = async (req, res) => {
  const userId = req.user.id;
  const { coinId, quantity, price } = req.body;

  if (!coinId) return res.status(400).json({ message: "Missing coinId" });

  try {
    const existing = await PortfolioModel.findOne({ user: userId, coin: coinId });

    if (existing) {
      existing.quantity += quantity;
      existing.price = price;
      await existing.save();
      return res.json(existing);
    }

    const newEntry = new PortfolioModel({
      user: userId,
      coin: coinId,
      quantity,
      price,
    });

    const saved = await newEntry.save();
    const populated = await saved.populate("coin");
    res.status(201).json(populated);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// UPDATE COIN
export const updatePortfolioCoin = async (req, res) => {
  const userId = req.user.id;
  const { coinId } = req.params;
  const { quantity, price } = req.body;

  try {
    const updated = await PortfolioModel.findOneAndUpdate(
      { user: userId, coin: coinId },
      { quantity, price },
      { new: true }
    ).populate("coin");

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// DELETE COIN
export const deletePortfolioCoin = async (req, res) => {
  const userId = req.user.id;
  const { coinId } = req.params;

  try {
    await PortfolioModel.findOneAndDelete({ user: userId, coin: coinId });
    res.json({ message: "Coin removed" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
