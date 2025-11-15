import React from 'react'
import { Button } from "antd";
import { TokenIcon } from "@web3icons/react";
const Banner = () => {
  return (
    <div className="py-10 md:px-32 flex flex-col md:flex-row items-center gap-12 border-b-gray-200 border-b-2 ">
    <div className="md:w-1/2 flex flex-col justify-center">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 leading-tight">
        Buy & Sell <br /><span className="text-blue-500" >Crypto Instant</span>
      </h1>
      <p className="text-gray-600 mb-6 text-lg">
        Join world’s biggest & trusted Exchange. Trade in BITCOIN, ETHEREUM,
        Ripple and many more currencies.
      </p>
      <Button
        type="primary"
        size="large"
        className="bg-blue-600 hover:bg-blue-700 w-fit rounded-md"
        onClick={() => (window.location.href = "/market")}
      >
        Start Trading
      </Button>
      <div className="flex gap-4 mt-8">
        <div className="h-10 w-10 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-200 transition duration-300">
          <TokenIcon symbol="btc" size="32" />
        </div>
        <div className="h-10 w-10 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-200 transition duration-300">
          <TokenIcon symbol="eth" size="32" />
        </div>
        <div className="h-10 w-10 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-200 transition duration-300">
          <TokenIcon symbol="xrp" size="32" />
        </div>
        <div className="h-10 w-10 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-200 transition duration-300">
          <TokenIcon symbol="bch" size="32" />
        </div>
      </div>
    </div>

    <div className="md:w-1/2 flex justify-center items-center">
      <div className="relative">
        <img
          src="/revenue.jpg"
          alt="Crypto Dashboard"
          className="w-1000 max-w-full"
        />
      </div>
    </div>
  </div>
);
};

export default Banner
