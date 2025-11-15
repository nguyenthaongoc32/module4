import React, { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl } from "../App";
import { Sparklines, SparklinesLine } from "react-sparklines";
import BuyCard from "../component/market/BuyCard";

const WatchList = () => {
  const [coins, setCoins] = useState([]);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [newCoin, setNewCoin] = useState({
    rank: "",
    name: "",
    symbol: "",
    price: "",
    change24h: "",
    high24h: "",
    low24h: "",
    icon: "",
    history: "",
  });

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const coinsPerPage = 10;

  useEffect(() => {
    fetchCoins();
  }, []);

  const fetchCoins = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/coins`);
      setCoins(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddCoin = async () => {
    try {
      const historyArray = newCoin.history
        ? newCoin.history.split(",").map((n) => Number(n))
        : [];

      const res = await axios.post(`${backendUrl}/api/coins`, {
        ...newCoin,
        history: historyArray,
      });

      setCoins((prev) => [...prev, res.data]);
      setNewCoin({
        rank: "",
        name: "",
        symbol: "",
        price: "",
        change24h: "",
        high24h: "",
        low24h: "",
        icon: "",
        history: "",
      });
      setModalOpen(false);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredCoins = coins.filter((coin) =>
    coin.name?.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination calculations
  const indexOfLastCoin = currentPage * coinsPerPage;
  const indexOfFirstCoin = indexOfLastCoin - coinsPerPage;
  const currentCoins = filteredCoins.slice(indexOfFirstCoin, indexOfLastCoin);
  const totalPages = Math.ceil(filteredCoins.length / coinsPerPage);

  return (
    <div className="p-6 bg-gray-100 min-h-screen px-32">
   
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h1 className="text-3xl font-bold">Watchlist</h1>
        <button
          onClick={() => setModalOpen(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Add Coin
        </button>
      </div>

    
      <div className="mb-6 flex items-center bg-white rounded-xl shadow px-4 py-3 w-full max-w-md">
        <input
          type="text"
          placeholder="Search coin..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 outline-none text-gray-700"
        />
      </div>

 
      <div className="flex flex-col lg:flex-row gap-6">
     
        <div className="flex-1 bg-white rounded-2xl shadow-md overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50">
              <tr>
                <th className="py-3 px-4 text-gray-600 uppercase text-sm">Rank</th>
                <th className="py-3 px-4 text-gray-600 uppercase text-sm">Name</th>
                <th className="py-3 px-4 text-gray-600 uppercase text-sm">Price</th>
                <th className="py-3 px-4 text-gray-600 uppercase text-sm">24h</th>
                <th className="py-3 px-4 text-gray-600 uppercase text-sm">High</th>
                <th className="py-3 px-4 text-gray-600 uppercase text-sm">Low</th>
                <th className="py-3 px-4 text-gray-600 uppercase text-sm">Chart</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              {currentCoins.map((coin) => (
                <tr
                  key={coin._id}
                  className="border-b hover:bg-gray-50 transition cursor-pointer"
                >
                  <td className="py-3 px-4">
                    <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded-full font-semibold">
                      {coin.rank ?? "-"}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-medium">
                    {coin.name ?? "-"} <span className="text-gray-400">({coin.symbol ?? "-"})</span>
                  </td>
                  <td className="py-3 px-4 font-semibold">
                    {coin.price != null ? `$${coin.price.toLocaleString()}` : "-"}
                  </td>
                  <td className={`py-3 px-4 font-bold ${coin.change24h >= 0 ? "text-green-500" : "text-red-500"}`}>
                    {coin.change24h != null ? `${coin.change24h}%` : "-"}
                  </td>
                  <td className="py-3 px-4">{coin.high24h != null ? `$${coin.high24h.toLocaleString()}` : "-"}</td>
                  <td className="py-3 px-4">{coin.low24h != null ? `$${coin.low24h.toLocaleString()}` : "-"}</td>
                  <td className="py-3 px-4 w-32">
                    <Sparklines data={coin.history || []} limit={20}>
                      <SparklinesLine
                        color={coin.change24h >= 0 ? "#4ade80" : "#f87171"}
                        style={{ strokeWidth: 3, fill: "none" }}
                      />
                    </Sparklines>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

      
          <div className="flex justify-center items-center py-4 gap-2 bg-gray-50">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
            >
              Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 rounded-lg ${
                  currentPage === i + 1 ? "bg-indigo-600 text-white" : "bg-gray-200 hover:bg-gray-300"
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>

     
        <div className="lg:w-1/3">
          <BuyCard />
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-11/12 md:w-2/3 lg:w-1/2 shadow-lg relative">
            <h2 className="text-xl font-semibold mb-4">Add New Coin</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {["rank","name","symbol","price","change24h","high24h","low24h","icon","history"].map((field) => (
                <input
                  key={field}
                  placeholder={field}
                  value={newCoin[field]}
                  onChange={(e) => setNewCoin({ ...newCoin, [field]: e.target.value })}
                  className="border p-2 rounded-lg w-full focus:ring-2 focus:ring-indigo-400 outline-none"
                />
              ))}
            </div>
            <div className="flex justify-end mt-6 gap-2">
              <button onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 transition">Cancel</button>
              <button onClick={handleAddCoin} className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition">Add Coin</button>
            </div>
            <button onClick={() => setModalOpen(false)} className="absolute top-3 right-3 text-gray-500 hover:text-gray-700">✕</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default WatchList;
