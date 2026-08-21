// conneting css file
import "../stylingFolder/cardPage.css";
// importing array
import {plansDetail} from "../constantData/plansData.js"
//importing icon for feature
import { LuCircleCheck } from "react-icons/lu";
// StateContext API
import { StateContext } from "../contextAPI/StateContext.js";
// useContext Hook
import { useContext } from "react";
const PricingCard = ({planData, children}) => {
  let {
    plan_id,
    plan_title,
    month_plan_price,
    annual_plan_price,
    plan_for,
    first_feature,
    second_feature,
    third_feature,
    fourth_feature,
    fifth_feature,
    plan_highlight,
    button_text
  } = planData;
  // extracting data
  let {isMonthly} = useContext(StateContext);
 return (
 <section className='parent-card-container'  key={plan_id}>
        {/* Parent Container */}
      <div className="card-container">
        {/* Text to Highlight the Plan */}
        <p className="recommendation">{plan_highlight}</p>
          {/* Card Header */}
          <header className="card-header">
            <h2 className="plan-heading">
              {plan_title}
            </h2>
            <h3 className="plan-price">
              {isMonthly ? month_plan_price : annual_plan_price}
            </h3>
            <p className="recommended-for">
              {plan_for}
            </p>
          </header>
          {/* Card Features List */}
          <div className="features-list">
            <ul className="features">
              <li className="feature">
                <LuCircleCheck className="feature-icon"/>
               <span>{first_feature}</span> 
                </li>
              <li className="feature">
                <LuCircleCheck className="feature-icon"/>
              <span>{second_feature}</span>  
                </li>
              <li className="feature">
               <LuCircleCheck className="feature-icon"/>
               <span>{third_feature}</span> 
                </li>
              <li className="feature">
               <LuCircleCheck className="feature-icon"/>
              <span>{fourth_feature}</span> 
                </li>
              <li className="feature">
               <LuCircleCheck className="feature-icon"/>
               <span>{fifth_feature}</span> 
                </li>
            </ul>
          </div>
          {/* Card Footer */}
          <footer className="card-footer">
            <button className="buy-btn">{button_text}</button>
            <p className="offered-by">{children}</p>
          </footer>
        </div>
</section>
) 
}

export default PricingCard;
