import { Select } from "antd";
import MarketCapCardsSection from "../component/market/MarketCapCardSection";
import Input from "antd/es/input/Input";
import MarketTable from "../component/market/MaketTable";
import WatchlistCard from "../component/market/WatchListCard";
import BuyCard from "../component/market/BuyCard";

const Market = () => {
  return (
    <div>
      <div className="py-12 px-32 md:px-32">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
              Cryptocurrency Prices by Market Cap
            </h2>
            <p className="text-gray-600">
              Lorem ipsum is simply dummy text of the printing and typesetting
              industry.
            </p>
          </div>
          <div className="flex gap-2 mt-4 sm:mt-0">
            <Select defaultValue="Filter" className="w-32" suffixIcon="▼">
              <Select.Option value="Filter">Filter</Select.Option>
            </Select>
            <Select defaultValue="Today" className="w-32" suffixIcon="▼">
              <Select.Option value="Today">Today</Select.Option>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-7 gap-6 mt-8">
          <div className="lg:col-span-5">
            <div className="bg-white p-4 rounded-lg shadow-md mb-6 border border-gray-100">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex flex-wrap gap-2">
                  <Select defaultValue="Category" className="w-32">
                    <Select.Option value="Category">Category</Select.Option>
                  </Select>
                  <Select defaultValue="Algorithm" className="w-32">
                    <Select.Option value="Algorithm">Algorithm</Select.Option>
                  </Select>
                  <Select defaultValue="Platform" className="w-32">
                    <Select.Option value="Platform">Platform</Select.Option>
                  </Select>
                  <Select defaultValue="Industry" className="w-32">
                    <Select.Option value="Industry">Industry</Select.Option>
                  </Select>
                </div>
                <div className="flex gap-2">
                  <Input
                    placeholder="Search Coin Name"
                    className="w-48 rounded-md border-gray-300"
                  />
                  <Select defaultValue="Show 10" className="w-24">
                    <Select.Option value="Show 10">Show 10</Select.Option>
                    <Select.Option value="Show 20">Show 20</Select.Option>
                    <Select.Option value="Show 50">Show 50</Select.Option>
                  </Select>
                </div>
              </div>
            </div>
            <MarketTable />
          </div>
          <div className="lg:col-span-2">
            <BuyCard />
            <WatchlistCard />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Market;