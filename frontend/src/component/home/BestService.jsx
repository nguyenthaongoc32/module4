import React from 'react'
import {
    FaShieldAlt,
    FaHandHoldingUsd,
    FaDollarSign,
    FaGift,
    FaBolt,
    FaLock,
    FaFileAlt,
    FaHeadset,
  } from "react-icons/fa";
const BestService = () => {
    const bestService = [
        {
          title: "Safty Comes First",
          description:
            "Lorem ipsum dolor sit amet, dui consectetur adipiscing elit. Nihil aenean du aliquet amet.",
          icon: <FaShieldAlt className="text-blue-600" />,
        },
        {
          title: "Easy Deposit & Withdraws",
          description:
            "Lorem ipsum dolor sit amet, dui consectetur adipiscing elit. Nihil aenean du aliquet amet.",
          icon: < FaHandHoldingUsd className="text-blue-600" />,
        },
        {
          title: "Low Charges",
          description:
            "Lorem ipsum dolor sit amet, dui consectetur adipiscing elit. Nihil aenean du aliquet amet.",
          icon: <FaDollarSign className="text-blue-600" />,
        },
        {
          title: "Bonus & Refferal",
          description:
            "Lorem ipsum dolor sit amet, dui consectetur adipiscing elit. Nihil aenean du aliquet amet.",
          icon: <FaGift className="text-blue-600" />,
        },
        {
          title: "Fast Transactions",
          description:
            "Lorem ipsum dolor sit amet, dui consectetur adipiscing elit. Nihil aenean du aliquet amet.",
          icon: <FaBolt className="text-blue-600" />,
        },
        {
          title: "Deep Encryption",
          description:
            "Lorem ipsum dolor sit amet, dui consectetur adipiscing elit. Nihil aenean du aliquet amet.",
          icon: <FaLock className="text-blue-600" />,
        },
        {
          title: "Fast KYC",
          description:
            "Lorem ipsum dolor sit amet, dui consectetur adipiscing elit. Nihil aenean du aliquet amet.",
          icon: <FaFileAlt className="text-blue-600" />,
        },
        {
          title: "24/7 Support",
          description:
            "Lorem ipsum dolor sit amet, dui consectetur adipiscing elit. Nihil aenean du aliquet amet.",
          icon: <FaHeadset className="text-blue-600" />,
        },
      ];
    
  return (
    <div className="py-12 px-6 md:px-12">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-4">
        Our Best Service
      </h2>
      <p className="text-gray-600 text-center mb-8">
        Lorem ipsum is simply dummy text of the printing and typesetting
        industry.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {bestService.map((bestService, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center"
          >
            <div className="text-3xl mb-4">{bestService.icon}</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {bestService.title}
            </h3>
            <p className="text-gray-600">{bestService.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BestService
