import { useEffect, useState } from "react";
import { Table, Button, message } from "antd";
import axios from "axios";
import { backendUrl } from "../../App";

const PortfolioAllocation = ({ userId }) => {
  const [portfolio, setPortfolio] = useState([]);
  const [loading, setLoading] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [selectedCoin, setSelectedCoin] = useState(null);

  const loadPortfolio = async () => {
    try {
      const token = localStorage.getItem("token"); 
      const res = await axios.get(`${backendUrl}/api/portfolio`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      

      if (res.data && Array.isArray(res.data)) {
        setPortfolio(res.data);
      } else {
        throw new Error("Data is invalid");
      }
    } catch (err) {
      console.error("Error loading portfolio:", err.response?.data || err.message || err);
      message.error("Error loading portfolio data. Please try again!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPortfolio();
  }, [userId]);

  const columns = [
    {
      title: "Coin",
      dataIndex: "coin",
      render: (coin) => (
        <div className="flex items-center">
          <div className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center mr-2">
            {coin.symbol[0]}
          </div>
          {coin.name} ({coin.symbol})
        </div>
      ),
    },
    { title: "Quantity", dataIndex: "quantity" },
    {
      title: "Buy Price",
      dataIndex: "price",
      render: (value) => `$${value}`,
    },
    {
      title: "Actions",
      render: (_, record) => (
        <Button
          type="link"
          onClick={() => {
            setSelectedCoin(record);
            setEditOpen(true);
          }}
        >
          Edit
        </Button>
      ),
    },
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
      <div className="flex justify-between mb-4">
        <h3 className="text-xl font-semibold">Coin Allocation</h3>
        <Button type="primary" onClick={() => setAddOpen(true)}>
          Add Coin
        </Button>
      </div>

      <Table
        dataSource={portfolio}
        columns={columns}
        loading={loading}
        rowKey={(r) => r._id}
      />
    </div>
  );
};

export default PortfolioAllocation;
