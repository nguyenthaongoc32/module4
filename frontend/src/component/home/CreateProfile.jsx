import React from 'react'
import { Button } from "antd";
import {
  UserOutlined,
  CreditCardOutlined,
  WalletOutlined,
  LineChartOutlined,
} from "@ant-design/icons";
const CreateProfile = () => {
  return (
    <div className="py-16 px-6 md:px-16 border-b-gray-200 border-b-2">
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Easy Way to Get Started
          </h2>
          <p className="text-gray-600 mb-6 text-lg">
            Lorem ipsum is simply dummy text of the printing and typesetting
            industry. Lorem ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown.
          </p>
          <Button
            type="primary"
            className="text-blue-600 text-lg p-0 flex items-center"
            onClick={() => (window.location.href = "/market")}
          >
            Start Trading
          </Button>
        </div>

        <div className="md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
     
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex flex-col items-center text-center">
            <div className="h-12 w-12 flex items-center justify-center bg-blue-100 rounded-full mb-4">
              <UserOutlined className="text-blue-600 text-2xl" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Create an Account
            </h3>
            <p className="text-gray-600 text-sm">
              Sign up with your email and mobile in just 5 minutes
            </p>
          </div>

      
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex flex-col items-center text-center">
            <div className="h-12 w-12 flex items-center justify-center bg-blue-100 rounded-full mb-4">
              <CreditCardOutlined className="text-blue-600 text-2xl" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Verify Bank Account
            </h3>
            <p className="text-gray-600 text-sm">
              Verify your bank account in easy way
            </p>
          </div>

        
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex flex-col items-center text-center">
            <div className="h-12 w-12 flex items-center justify-center bg-blue-100 rounded-full mb-4">
              <WalletOutlined className="text-blue-600 text-2xl" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Add Funds to Wallet
            </h3>
            <p className="text-gray-600 text-sm">
              Quickly add money to your investment wallet
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex flex-col items-center text-center">
            <div className="h-12 w-12 flex items-center justify-center bg-blue-100 rounded-full mb-4">
              <LineChartOutlined className="text-blue-600 text-2xl" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Start Trading Instantly
            </h3>
            <p className="text-gray-600 text-sm">
              Buy & sell a variety of top coins at the best prices
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CreateProfile
