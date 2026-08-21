// linking css file
import "../index.css";
// Importing all components
import Header from './Header';
import PricingCard from './PricingCard';
import Footer from './Footer';
// Importing array of plans data
import { plansDetail } from '../constantData/plansData';
// importing StateContext API
import { StateContext } from "../contextAPI/StateContext";
// useState Hook to Toggle Value
import { useState } from "react";
// 
const PricingSection = () => {
  let [isMonthly, setIsMonthly] = useState(true);
  return (
     <StateContext.Provider value={{isMonthly, setIsMonthly}}>
      {/*  */}
      <Header />
      <div className="pricing-cards">
      {
        plansDetail.map(
        (eachPlan) => {
          return <PricingCard planData = {eachPlan} key={eachPlan.plan_id} > Offered by SmartAI.com </PricingCard >
        }
        )
      }
      </div>
      {/*  */}
      <Footer />
      </StateContext.Provider>
  )
}

export default PricingSection;
