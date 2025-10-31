// HeroSection.jsx
import React from 'react';
import './HeroSection.css';
import heroImage from './assets/hero-section.svg';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-container">
        {/* Hero Content */}
        <div className="hero-content">
          <h1 className="hero-title">
            Confidently <span className="hero-highlight">Manage All Business</span> Spending
          </h1>
          
          <p className="hero-description">
            Spendesk Unified Approvals, Expenses, Invoices, And Accounting into One Streamlined Solutions
          </p>

          {/* CTA Buttons */}
          <div className="hero-buttons">
            <button className="btn-primary">
              <span>Book A Demo</span>
              <span className="btn-icon">➜</span>
            </button>
            <button className="btn-secondary">Try it out</button>
          </div>

          {/* Ratings */}
          <div className="hero-ratings">
            <div className="rating-item">
              <span className="rating-score">4.8 ON CAPTERRA</span>
              <div className="stars">
                <span className="star filled">★</span>
                <span className="star filled">★</span>
                <span className="star filled">★</span>
                <span className="star filled">★</span>
                <span className="star filled">★</span>
              </div>
            </div>
            
            <div className="rating-divider"></div>
            
            <div className="rating-item">
              <span className="rating-score">4.7 ON G2</span>
              <div className="stars">
                <span className="star filled">★</span>
                <span className="star filled">★</span>
                <span className="star filled">★</span>
                <span className="star filled">★</span>
                <span className="star half">★</span>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="hero-image-container">
          <img 
            src={heroImage} 
            alt="Business spending management dashboard" 
            className="hero-image"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;