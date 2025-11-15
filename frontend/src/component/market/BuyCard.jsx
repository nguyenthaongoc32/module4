import { useState, useEffect } from "react";
import { Input, Button, Tabs, message } from "antd";
import { DollarOutlined } from "@ant-design/icons";
import { FaBitcoin, FaWallet } from "react-icons/fa";
import axios from "axios";
import {backendUrl} from "../../App";
import {toast} from "react-toastify"
const BuyCard = () => {
  const [quantity, setQuantity] = useState("");
  const [orderType, setOrderType] = useState("market");
  const [activeTab, setActiveTab] = useState("buy");
  const [btcPrice, setBtcPrice] = useState(38447.54);
  const [wallet, setWallet] = useState({ usd: 0, btc: 0 });

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchWallet();
  }, []);

  const fetchWallet = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/user/wallet`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log("Wallet response:", res.data);
      
      setWallet(res.data);
    } catch (err) {
      console.error("Wallet fetch error:", err.response?.data || err.message);
      toast.error("Failed to fetch wallet");
    }
  };

  const handleTrade = async () => {
    if (!quantity || quantity <= 0) {
      toast.error("Please enter a valid quantity!");
      return;
    }

    try {
      const res = await axios.post(
        `${backendUrl}/api/trade/`,
        {
          symbol: "BTC",
          side: activeTab === "buy" ? "BUY" : "SELL",
          type: orderType.toUpperCase(),
          quantity: Number(quantity),
          price: btcPrice,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      console.log("Trade response:", res.data);

      toast.success(
        `${activeTab === "buy" ? "Buy" : "Sell"} order placed successfully!`
      );

      setQuantity("");
      fetchWallet();
    } catch (err) {
      console.error("Trade failed:", err.response?.data || err.message);
      toast.error(err.response?.data?.message || "Trade failed");
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-md">
      <h1 className="text-lg font-bold">Buy/Sell BTC</h1>
      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        centered
        tabBarGutter={80}
        items={[
          {
            key: "buy",
            label: (
              <span
                className={`${
                  activeTab === "buy" ? "text-blue-500" : "text-gray-500"
                }`}
              >
                Buy
              </span>
            ),
          },
          {
            key: "sell",
            label: (
              <span
                className={`${
                  activeTab === "sell" ? "text-blue-500" : "text-gray-500"
                }`}
              >
                Sell
              </span>
            ),
          },
        ]}
      />

      <div className="flex gap-2 mb-5">
        <button
          onClick={() => setOrderType("limit")}
          className={`flex-1 px-4 py-3 rounded-lg border text-sm font-medium ${
            orderType === "limit"
              ? "border-blue-300 text-blue-600"
              : "border-gray-300 text-gray-500"
          }`}
        >
          Limit
        </button>
        <button
          onClick={() => setOrderType("market")}
          className={`flex-1 px-4 py-3 rounded-lg border text-sm font-medium ${
            orderType === "market"
              ? "border-blue-300 text-blue-600"
              : "border-gray-300 text-gray-500"
          }`}
        >
          Market
        </button>
      </div>

      <div className="flex justify-between items-center bg-gray-50 p-3 rounded-lg mb-5">
        <div>
          <FaWallet className="text-gray-500 mr-1" />
          USD: ${wallet.usd?.toLocaleString() || 0}
        </div>
        <div>
          <FaBitcoin className="text-orange-500 mr-1" />
          BTC: {wallet.btc?.toFixed(6) || 0}
        </div>
      </div>

      <Input
        prefix={<FaBitcoin className="text-orange-500" />}
        placeholder="Quantity (BTC)"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
        type="number"
        className="mb-4 h-12 rounded-lg"
      />

      <Input
        prefix={<DollarOutlined />}
        placeholder="Value (USD)"
        value={quantity ? (quantity * btcPrice).toFixed(2) : ""}
        disabled
        className="mb-4 h-12 rounded-lg bg-gray-100"
      />

      <Button
        type="primary"
        block
        size="large"
        className="bg-blue-600 hover:bg-blue-700 rounded-lg mb-5"
        onClick={handleTrade}
      >
        {activeTab === "buy" ? "Buy BTC" : "Sell BTC"}
      </Button>
    </div>
  );
};

export default BuyCard;
