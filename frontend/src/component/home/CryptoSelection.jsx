import React from 'react'
const coins = [
    {
      name: "Bitcoin",
      short: "BTC",
      price: "$38,447.54",
      change: "+2%",
      color: "text-blue-500",
      iconBg: "bg-orange-500",
      graphColor: "stroke-blue-400"
    },
    {
      name: "Binance",
      short: "BNB",
      price: "$38,447.54",
      change: "+2%",
      color: "text-green-500",
      iconBg: "bg-yellow-500",
      graphColor: "stroke-blue-400"
    },
    {
      name: "Ethereum",
      short: "ETH",
      price: "$38,447.54",
      change: "-2%",
      color: "text-red-500",
      iconBg: "bg-blue-600",
      graphColor: "stroke-red-400"
    },
    {
      name: "XRP",
      short: "XRP",
      price: "$38,447.54",
      change: "+2%",
      color: "text-green-500",
      iconBg: "bg-indigo-600",
      graphColor: "stroke-blue-400"
    },
  ];
const CryptoSelection = () => {
  return (
    <div className="w-full bg-white py-16">
      <div className="text-center mb-10">
        <p className="text-blue-500 text-sm font-medium">Top Market</p>
        <h2 className="text-3xl font-bold text-gray-800 mt-2">
          Get Various Crypto Coin
        </h2>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
        {coins.map((coin, index) => (
          <div
            key={index}
            className="bg-white shadow-xl rounded-xl p-5 border border-gray-100 hover:shadow-2xl transition duration-300"
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-white ${coin.iconBg}`}
              >
                ●
              </div>
              <p className="font-semibold text-gray-700">{coin.name}</p>
              <span className="text-xs bg-gray-100 px-2 py-1 rounded">{coin.short}</span>
            </div>

            <p className="mt-4 font-bold text-xl">{coin.price}</p>

            <p className={`text-sm mt-3 ${coin.color}`}>{coin.change}</p>

            <svg viewBox="0 0 100 30" className={`w-full mt-4 ${coin.graphColor}`}>
              <path
                d="M0 20 Q 10 5, 20 15 T 40 10 T 60 18 T 80 12 T 100 20"
                strokeWidth="2"
                fill="transparent"
              />
            </svg>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CryptoSelection
