// linking css file
import "../index.css";
// Importing all components
import Header from './Header';
import PricingCard from './PricingCard';
import Footer from './Footer';
// Import array
import { plansDetail } from '../constantData/plansData';


const PricingSection = () => {
  return (
    <>
      {/*  */}
      <Header />
      <div className="pricing-cards">
      {
        plansDetail.map(
        (eachPlan) => {
          return <PricingCard planData = {eachPlan} key={eachPlan.plan_id}> Offered by SmartAI.com </PricingCard >
        }
        )
      }
      </div>
      {/*  */}
      <Footer />
    </>
  )
}

export default PricingSection;
