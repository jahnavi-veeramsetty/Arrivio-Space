import React, { useState } from 'react';
import { plans } from '../../data/plans';
import './Payment.css';

const Payment = () => {
  const [selectedPlan, setSelectedPlan] = useState('pro');
  const [paymentStep, setPaymentStep] = useState('select'); // 'select', 'checkout', 'success'
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: ''
  });

  const handlePlanSelect = (planId) => {
    setSelectedPlan(planId);
  };

  const handleCheckout = () => {
    if (selectedPlan !== 'free') {
      setPaymentStep('checkout');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePayment = (e) => {
    e.preventDefault();
    // Simulate payment processing
    setTimeout(() => {
      setPaymentStep('success');
    }, 1500);
  };

  const formatCardNumber = (value) => {
    return value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19);
  };

  const formatExpiry = (value) => {
    return value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2').slice(0, 5);
  };

  if (paymentStep === 'success') {
    return (
      <div className="payment-page page">
        <div className="container">
          <div className="success-container">
            <div className="success-icon">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
            </div>
            <h1>Payment Successful!</h1>
            <p>Thank you for upgrading to {plans.find(p => p.id === selectedPlan)?.name}.</p>
            <p className="success-detail">
              Your membership is now active. Enjoy all the premium features!
            </p>
            <a href="/" className="btn btn-primary btn-lg">
              Return to Home
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (paymentStep === 'checkout') {
    const plan = plans.find(p => p.id === selectedPlan);
    
    return (
      <div className="payment-page page">
        <div className="container">
          <div className="checkout-container">
            <button 
              className="back-btn"
              onClick={() => setPaymentStep('select')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
              Back to Plans
            </button>

            <div className="checkout-grid">
              <div className="checkout-form-section">
                <h1>Checkout</h1>
                <p className="checkout-subtitle">Complete your subscription to {plan.name}</p>

                <form className="checkout-form" onSubmit={handlePayment}>
                  <div className="form-group">
                    <label>Card Number</label>
                    <input
                      type="text"
                      name="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      value={formatCardNumber(formData.cardNumber)}
                      onChange={(e) => handleInputChange({ 
                        target: { 
                          name: 'cardNumber', 
                          value: e.target.value.replace(/\s/g, '') 
                        } 
                      })}
                      maxLength="19"
                      className="input"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Cardholder Name</label>
                    <input
                      type="text"
                      name="cardName"
                      placeholder="John Doe"
                      value={formData.cardName}
                      onChange={handleInputChange}
                      className="input"
                      required
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Expiry Date</label>
                      <input
                        type="text"
                        name="expiry"
                        placeholder="MM/YY"
                        value={formatExpiry(formData.expiry)}
                        onChange={(e) => handleInputChange({ 
                          target: { 
                            name: 'expiry', 
                            value: e.target.value.replace(/\D/g, '') 
                          } 
                        })}
                        maxLength="5"
                        className="input"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>CVV</label>
                      <input
                        type="text"
                        name="cvv"
                        placeholder="123"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        maxLength="4"
                        className="input"
                        required
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary btn-lg pay-btn">
                    Pay ${plan.price.toFixed(2)}/month
                  </button>

                  <p className="secure-notice">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                    Your payment information is secure and encrypted
                  </p>
                </form>
              </div>

              <div className="order-summary">
                <h3>Order Summary</h3>
                <div className="summary-plan">
                  <span>{plan.name}</span>
                  <span>${plan.price.toFixed(2)}/mo</span>
                </div>
                <div className="summary-features">
                  {plan.features.slice(0, 4).map((feature, index) => (
                    <div key={index} className="feature-item">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="summary-total">
                  <span>Total</span>
                  <span>${plan.price.toFixed(2)}/month</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-page page">
      <div className="container">
        <div className="page-header text-center">
          <h1 className="page-title">Choose Your Plan</h1>
          <p className="page-subtitle">
            Select the perfect membership to unlock your community experience
          </p>
        </div>

        <div className="plans-grid">
          {plans.map(plan => (
            <div 
              key={plan.id}
              className={`plan-card card ${plan.highlighted ? 'highlighted' : ''} ${selectedPlan === plan.id ? 'selected' : ''}`}
              onClick={() => handlePlanSelect(plan.id)}
            >
              {plan.highlighted && (
                <div className="plan-badge">Most Popular</div>
              )}
              <div className="plan-header">
                <h3 className="plan-name">{plan.name}</h3>
                <p className="plan-description">{plan.description}</p>
              </div>
              <div className="plan-price">
                <span className="price-amount">${plan.price}</span>
                {plan.price > 0 && <span className="price-period">/{plan.period}</span>}
              </div>
              <ul className="plan-features">
                {plan.features.map((feature, index) => (
                  <li key={index}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <button 
                className={`btn ${plan.highlighted ? 'btn-primary' : 'btn-secondary'} btn-lg plan-btn`}
                onClick={(e) => {
                  e.stopPropagation();
                  handlePlanSelect(plan.id);
                  if (plan.id !== 'free') {
                    handleCheckout();
                  }
                }}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>

        <div className="payment-features">
          <div className="feature">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            </svg>
            <span>Secure Payment</span>
          </div>
          <div className="feature">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            <span>Cancel Anytime</span>
          </div>
          <div className="feature">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
            <span>Money Back Guarantee</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
