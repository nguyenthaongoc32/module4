import React, { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl } from "../../App";

const WatchListCard = () => {
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    axios
      .get(`${backendUrl}/api/coins`)
      .then((res) => {
        setWatchlist(res.data.slice(0, 8));
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100 mt-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Watchlist</h3>

      <div className="space-y-3">
        {watchlist.map((coin) => (
          <div
            key={coin._id}
            className="flex justify-between items-center p-3 rounded-md hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center">
              <div className="w-6 h-6 rounded-full mr-2 flex items-center justify-center text-white font-bold bg-blue-500">
                {coin.name?.[0] || "?"}
              </div>

              <span className="font-semibold text-gray-800">{coin.name || "-"}</span>
              <span className="ml-2 text-gray-500">{coin.symbol || "-"}</span>
            </div>

            <div className="text-right">
              <div className="font-medium text-gray-800">
                {coin.price != null ? `$${coin.price.toLocaleString()}` : "-"}
              </div>

              <div
                className={`text-sm ${
                  coin.change24h != null
                    ? coin.change24h >= 0
                      ? "text-green-500"
                      : "text-red-500"
                    : "text-gray-400"
                }`}
              >
                {coin.change24h != null ? `${coin.change24h}%` : "-"}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WatchListCard;
