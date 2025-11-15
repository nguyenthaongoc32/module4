import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table } from "antd";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { backendUrl } from "../../App";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const MarketTable = () => {
  const [coins, setCoins] = useState([]);

  useEffect(() => {
    axios
      .get(`${backendUrl}/api/coins`)
      .then((res) => setCoins(res.data))
      .catch((err) => console.log(err));
  }, []);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: { display: false },
      y: { display: false },
    },
    elements: { point: { radius: 0 } },
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false },
    },
  };

  const columns = [
    {
      title: "#",
      dataIndex: "rank",
      key: "rank",
      width: 60,
      align: "center",
      render: (value) => (
        <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded-full font-semibold">
          {value != null ? value : "-"}
        </span>
      ),
    },
    {
      title: "Coin Name",
      dataIndex: "name",
      key: "name",
      render: (text, record) => (
        <div className="flex items-center">
          <div className="w-6 h-6 rounded-full mr-2 flex items-center justify-center text-white font-bold bg-blue-500">
            {text?.[0] || "?"}
          </div>
          <span className="font-semibold text-gray-900">{text || "-"}</span>
          <span className="ml-2 text-gray-500">{record.symbol || "-"}</span>
        </div>
      ),
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (value) => (
        <span className="font-medium text-gray-800">
          {value != null ? `$${value.toLocaleString()}` : "-"}
        </span>
      ),
    },
    {
      title: "24h%",
      dataIndex: "change24h",
      key: "change24h",
      render: (value) => (
        <span
          className={`font-medium ${
            value >= 0 ? "text-green-500" : "text-red-500"
          }`}
        >
          {value != null ? `${value}% ${value >= 0 ? "↑" : "↓"}` : "-"}
        </span>
      ),
    },
    {
      title: "24h High",
      dataIndex: "high24h",
      key: "high24h",
      render: (value) => (
        <span className="text-gray-600">
          {value != null ? `$${value.toLocaleString()}` : "-"}
        </span>
      ),
    },
    {
      title: "24h Low",
      dataIndex: "low24h",
      key: "low24h",
      render: (value) => (
        <span className="text-gray-600">
          {value != null ? `$${value.toLocaleString()}` : "-"}
        </span>
      ),
    },
    {
      title: "Chart",
      key: "chart",
      render: (_, record) => {
        const chartData = {
          labels: record.history?.map(() => "") || [],
          datasets: [
            {
              data: record.history || [],
              borderColor:
                record.change24h >= 0
                  ? "#3B82F6"
                  : "#EF4444",
              borderWidth: 1,
              fill: false,
            },
          ],
        };

        return (
          <div className="w-24 h-8">
            <Line data={chartData} options={chartOptions} />
          </div>
        );
      },
    },
  ];

  return (
    <Table
      dataSource={coins}
      columns={columns}
      pagination={{ pageSize: 10 }}
      rowKey="_id"
      className="bg-white rounded-lg shadow-md border border-gray-100"
      rowClassName="hover:bg-gray-50 transition-colors"
    />
  );
};

export default MarketTable;
