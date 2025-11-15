import PortfolioOverview from "../component/portfolio/PortfolioOverview";
import PortfolioAllocation from "../component/portfolio/PortfolioAllocation";
import BuyCard from "../component/market/BuyCard";

const Portfolio = ({ userId }) => {
  return (
    <div className="py-12 px-6 md:px-12 bg-gray-50 min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-7 gap-6">
        <div className="lg:col-span-5">
          <PortfolioOverview userId={userId} />
          <PortfolioAllocation userId={userId} />
        </div>
        <div className="lg:col-span-2">
          <BuyCard/>
          </div>
          </div>
          </div>
  )}
  export default Portfolio
