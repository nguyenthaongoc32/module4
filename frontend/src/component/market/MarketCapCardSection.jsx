import React,  { useEffect, useState } from 'react'
import axios from "axios";
import { backendUrl } from '../../App';
import { Sparklines, SparklinesLine } from "react-sparklines";

const MarketCapCardSection = () => {
    const [coins , setCoins] = useState([]);

    useEffect(() => {
        axios.get(`${backendUrl}/api/coins`)
          .then(res => setCoins(res.data))
          .catch(err => console.log(err));
      }, []);
  return (
    <div className="p-6">
    <h1 className="text-xl font-bold mb-4">Market Coins</h1>

    <table className="w-full text-left border-collapse bg-white shadow-lg rounded-lg">
      <thead>
        <tr className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
          <th className="py-3 px-4">Rank</th>
          <th className="py-3 px-4">Name</th>
          <th className="py-3 px-4">Price</th>
          <th className="py-3 px-4">24h</th>
          <th className="py-3 px-4">High</th>
          <th className="py-3 px-4">Low</th>
          <th className="py-3 px-4">Chart</th>
        </tr>
      </thead>

      <tbody className="text-gray-700 text-sm">
        {coins.map((coin) => (
          <tr key={coin._id} className="border-b hover:bg-gray-50">
            <td className="py-3 px-4">{coin.rank}</td>

            <td className="py-3 px-4 font-medium">
              {coin.name}
              <span className="text-gray-400"> ({coin.symbol})</span>
            </td>

            <td className="py-3 px-4">${coin.price.toLocaleString()}</td>

            <td className={`py-3 px-4 font-bold ${coin.change24h >= 0 ? "text-green-500" : "text-red-500"}`}>
              {coin.change24h}%
            </td>

            <td className="py-3 px-4">${coin.high24h}</td>
            <td className="py-3 px-4">${coin.low24h}</td>

            <td className="py-3 px-4 w-32">
              <Sparklines data={coin.history} limit={20}>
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
  </div>

  )
}

export default MarketCapCardSection
