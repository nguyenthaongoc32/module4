import { useEffect, useState } from "react";
import { Button, message, Table } from "antd";
import { EyeInvisibleOutlined, EyeOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons";
import axios from "axios";
import { backendUrl } from "../../App";
import AddCoinModal from "./AddCoinModal";
import EditCoinModal from "./EditCoinModal";

const PortfolioOverview = ({ userId }) => {
  const [hideBalance, setHideBalance] = useState(false);
  const [loading, setLoading] = useState(false);
  const [portfolio, setPortfolio] = useState([]);

  const [investment, setInvestment] = useState(0);
  const [currentValue, setCurrentValue] = useState(0);
  const [profitLoss, setProfitLoss] = useState(0);
  const [profitPercent, setProfitPercent] = useState(0);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editCoinData, setEditCoinData] = useState(null);

  const fetchPortfolio = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
  
      const res = await axios.get(`${backendUrl}/api/portfolio`, {
        headers: { Authorization: `Bearer ${token}` },
      });
  
      const data = res.data || [];
      setPortfolio(data);
  
      const totalInvestment = data.reduce((sum, item) => sum + item.quantity * item.price, 0);
      const totalCurrent = data.reduce((sum, item) => sum + item.quantity * (item.coin?.currentPrice || 0), 0);
      const totalPL = totalCurrent - totalInvestment;
      const percent = totalInvestment > 0 ? (totalPL / totalInvestment) * 100 : 0;
  
      setInvestment(totalInvestment);
      setCurrentValue(totalCurrent);
      setProfitLoss(totalPL);
      setProfitPercent(percent);
  
    } catch (err) {
      console.error("Error loading portfolio:", err);
      message.error("Failed to load portfolio overview. Please try again!");
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchPortfolio();
  }, []); // 🚀 ONLY ON INITIAL LOAD
  
  const formatMoney = (num) =>
    num.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const columns = [
    {
      title: "Coin",
      dataIndex: ["coin", "name"],
      key: "name",
    },
    {
      title: "Symbol",
      dataIndex: ["coin", "symbol"],
      key: "symbol",
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      key: "quantity",
      render: (qty) => hideBalance ? "****" : qty,
    },
    {
      title: "Buy Price",
      dataIndex: "price",
      key: "price",
      render: (price) => hideBalance ? "****" : `$${formatMoney(price)}`,
    },
    {
      title: "Current Price",
      dataIndex: ["coin", "currentPrice"],
      key: "currentPrice",
      render: (price) => hideBalance ? "****" : `$${formatMoney(price)}`,
    },
    {
      title: "Total Value",
      key: "total",
      render: (_, record) => hideBalance ? "****" : `$${formatMoney(record.quantity * (record.coin?.currentPrice || 0))}`,
    },
    {
      title: "Profit/Loss",
      key: "pl",
      render: (_, record) => {
        const pl = (record.coin?.currentPrice || 0) * record.quantity - record.price * record.quantity;
        const color = pl >= 0 ? "green" : "red";
        return hideBalance ? "****" : <span style={{ color }}>{`$${formatMoney(pl)}`}</span>;
      },
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Button
          icon={<EditOutlined />}
          onClick={() => {
            setEditCoinData(record);
            setIsEditModalOpen(true);
          }}
        >
          Edit
        </Button>
      ),
    },
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 mb-6">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Portfolio</h2>
          <p className="text-sm text-gray-500">Updated automatically from live data</p>
        </div>

        <div className="flex space-x-2">
          <Button
            type="text"
            icon={hideBalance ? <EyeOutlined /> : <EyeInvisibleOutlined />}
            onClick={() => setHideBalance(!hideBalance)}
          >
            {hideBalance ? "Show" : "Hide"} Price
          </Button>

          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setIsAddModalOpen(true)}
          >
            Add Coin
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
        <div>
          <div className="flex items-center mb-2">
            <span className="text-lg font-semibold text-gray-800 mr-2">Available Balance</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">
            {hideBalance ? "****" : `$${formatMoney(investment)}`}
          </p>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="text-lg font-semibold text-gray-800 mb-2">Total Investment</div>
          <p className="text-xl font-bold text-gray-800">
            {hideBalance ? "****" : `$${formatMoney(investment)}`}
          </p>
        </div>

        <div className="bg-pink-50 p-4 rounded-lg">
          <div className="text-lg font-semibold text-gray-800 mb-2">Total Current Value</div>
          <p className="text-xl font-bold text-gray-800">
            {hideBalance ? "****" : `$${formatMoney(currentValue)}`}
          </p>
        </div>

        <div className="bg-green-50 p-4 rounded-lg">
          <div className="text-lg font-semibold text-gray-800 mb-2">Profit / Loss</div>
          <p className={`text-xl font-bold ${profitLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
            {hideBalance ? "****" : `$${formatMoney(profitLoss)}`}
            <span className="text-sm ml-2">
              {profitLoss >= 0 ? "+" : ""}
              {profitPercent.toFixed(2)}%
            </span>
          </p>
        </div>
      </div>

      <Table
        columns={columns}
        dataSource={portfolio}
        rowKey={(record) => record._id}
        loading={loading}
      />

      {/* Modal */}
      <AddCoinModal
  open={isAddModalOpen}
  onClose={() => setIsAddModalOpen(false)}
  onSuccess={fetchPortfolio}
/>

<EditCoinModal
  open={isEditModalOpen}
  onClose={() => setIsEditModalOpen(false)}
  coinData={editCoinData}
  onSuccess={fetchPortfolio}
/>

    </div>
  );
};

export default PortfolioOverview;
