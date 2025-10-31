import React from 'react';
import './Trusted.css';
import FLogo from './assets/f.svg';
import Partner from './assets/partner1.svg';
import Illustration1 from './assets/illustration1.svg';
import Illustration2 from './assets/illustration2.svg';

const Trusted = () => {
  return (
    <section className="trusted-section">
      <div className="trusted-container">
        {/* First Section - Take Control */}
        <p className='text'>Our Partner</p>
        <div className='Partner-logos'>
            <img src={FLogo} alt="" />
            <img src={Partner} alt="" />
            <img src={Partner} alt="" />
            <img src={Partner} alt="" />
            <img src={Partner} alt="" />
        </div>
        <div className="trusted-content-block">
          <h2 className="trusted-title">
            Take Control Of <span className="trusted-highlight">Company Spending</span>
          </h2>
          
          <p className="trusted-description">
            Spending at work requires process and control. So use, multiple payment just adds to 
            late invoices. Get ready your team efficient and keep tabs, every step of the way.
          </p>

          {/* Statistics Cards */}
          <div className="stats-grid">
            {/* Card 1 */}
            <div className="stat-card stat-card-primary">
              <div className="stat-illustration">
                <div className="illustration-box">
                  <img src={Illustration1} alt="" />
                </div>
              </div>
              <h3 className="stat-title">100% Visibility On All Spending</h3>
              <p className="stat-description">
                Record employee's always incorrect data into one platform, pay easily (and)
              </p>
            </div>

            {/* Card 2 */}
            <div className="stat-card">
              <div className="stat-illustration">
                <div className="illustration-circle">
                  <img src={Illustration2} alt="" />
                </div>
              </div>
              <h3 className="stat-title">100% Visibility On All Spending</h3>
              <p className="stat-description">
                Record employee's always incorrect data into one platform, pay easily (and)
              </p>
            </div>

            {/* Card 3 */}
            <div className="stat-card">
              <div className="stat-illustration">
                <div className="illustration-circle">
                    <img src={Illustration2} alt="" />
                </div>
              </div>
              <h3 className="stat-title">100% Visibility On All Spending</h3>
              <p className="stat-description">
                Record employee's always incorrect data into one platform, pay easily (and)
              </p>
            </div>
          </div>
        </div>

        {/* Second Section - Peace of Mind */}
        <div className="trusted-content-block trusted-content-secondary">
          <h2 className="trusted-title-secondary">
            Peace of Mind With Scalable Spend Management Tools
          </h2>
          
          <p className="trusted-description">
            Spending at work requires process and control. So use, multiple payment just adds to 
            late invoices that helps your team efficient and automate every step of the way.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Trusted;