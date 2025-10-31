// Card.jsx (Enhanced version)
import React from 'react';
import './Card.css';

// Import images
import requestImage from './assets/request-image.svg';
import transactionImage from './assets/transaction-image.svg';
import teamMemberImage from './assets/team-member-image.svg';
import invoiceImage from './assets/invoice-image.svg';

const FeatureCard = ({ category, title, description, linkText, image, imageType }) => {
  return (
    <div className="feature-card">
      <div className="card-visual-container">
        <img 
          src={image} 
          alt={title} 
          className={`card-visual ${imageType}`}
        />
      </div>
      
      <div className="card-info">
        <span className="card-category">{category}</span>
        <h3 className="card-heading">{title}</h3>
        <p className="card-text">{description}</p>
        <a href="#" className="card-link">
          {linkText}
          <span className="link-arrow">→</span>
        </a>
      </div>
    </div>
  );
};

const Card = () => {
  return (
    <section className="card-section">
      <div className="card-container">
        {/* Row 1 */}
        <div className="card-row">
          <FeatureCard
            category="Control"
            title="Take Back Financial Control"
            description="Get A Streamlined Spend Request And Approval Process To Increase Accountability Without Blocking Employees."
            linkText="Learn More"
            image={requestImage} 
            imageType="card" 
          />
          
          <FeatureCard
            category="Pay"
            title="Issue Virtual & Physical Card"
            description="Enable Faster & Purchasing giving Employee. Access To The Funds They Need In A Safe And Well."
            linkText="Close"
            image={transactionImage}
            imageType="transactions"
          />
        </div>

        {/* Row 2 */}
        <div className="card-row">
          <FeatureCard
            category="Control"
            title="Take Back Financial Control"
            description="Get A Streamlined Spend Request And Approval Process To Increase Accountability Without Blocking Employees."
            linkText="Learn More"
            image={teamMemberImage} 
            imageType="team"
          />
          
          <FeatureCard
            category="Control"
            title="Take Back Financial Control"
            description="Get A Streamlined Spend Request And Approval Process To Increase Accountability Without Blocking Employees."
            linkText="Learn More"
            image={invoiceImage}
            imageType="invoices"
          />
        </div>
      </div>
    </section>
  );
};

export default Card;
