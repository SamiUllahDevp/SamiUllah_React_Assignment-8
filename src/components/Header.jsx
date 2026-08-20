import React, { useState } from 'react'
// connecting css file
import "../stylingFolder/headerSection.css";

const Header = () => {
  // useState to change monthly or annual text
  let [isMonthly, setIsMonthly] = useState(true)
  // function to change text to monthly or annual
  let handleClick = () => {
    setIsMonthly(isMonthly ? false : true)
  }
  return (
    <section className='parent-header-container'>
      <header className="pricing-header">
        <h2 className="pricing-heading">
          Select a Membership for Yourself or Your Team
        </h2>
        <div className="pricing-toggle">
          <span className={`${isMonthly ? "monthly-billing" : ""}`}>Monthly Billing</span>
          <button onClick={handleClick}>{isMonthly ? "Monthly Billing" : "Annual Billing"}</button>
          <span className={`${!isMonthly ? "annual-billing" : ""}`}>Annual Billing (Save 20%)</span>
        </div>
      </header>
    </section>
  )
}

export default Header;
