import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Check, 
  Crown, 
  Star, 
  Shield, 
  Zap, 
  Users, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import './PremiumPricing.css';

const PremiumPricing = () => {
  const [billingCycle, setBillingCycle] = useState('annual');
  const [hoveredPlan, setHoveredPlan] = useState(null);

  const plans = [
    {
      name: 'Starter',
      subtitle: 'Perfect for individuals',
      icon: Star,
      monthlyPrice: 29,
      annualPrice: 290,
      popular: false,
      color: '#4facfe',
      features: [
        '1,000 detections/month',
        'Basic AI models',
        'Email support',
        'Standard accuracy (95%)',
        'Image & video support',
        '48-hour processing',
        'Basic reporting'
      ],
      limits: {
        detections: '1K',
        users: '1',
        storage: '5GB',
        support: 'Email'
      }
    },
    {
      name: 'Professional',
      subtitle: 'For growing businesses',
      icon: Shield,
      monthlyPrice: 99,
      annualPrice: 990,
      popular: true,
      color: '#00d4ff',
      features: [
        '10,000 detections/month',
        'Advanced AI models',
        'Priority support',
        'High accuracy (99%)',
        'All media types',
        'Real-time processing',
        'Advanced analytics',
        'API access',
        'Custom integrations'
      ],
      limits: {
        detections: '10K',
        users: '5',
        storage: '100GB',
        support: 'Priority'
      }
    },
    {
      name: 'Enterprise',
      subtitle: 'For large organizations',
      icon: Crown,
      monthlyPrice: 299,
      annualPrice: 2990,
      popular: false,
      color: '#d4af37',
      features: [
        'Unlimited detections',
        'Premium AI models',
        'Dedicated support',
        'Maximum accuracy (99.97%)',
        'All media types',
        'Instant processing',
        'Custom dashboards',
        'Full API suite',
        'White-label solutions',
        'On-premise deployment',
        'Custom training',
        'SLA guarantee'
      ],
      limits: {
        detections: 'Unlimited',
        users: 'Unlimited',
        storage: 'Unlimited',
        support: 'Dedicated'
      }
    }
  ];

  const calculateSavings = (monthly, annual) => {
    return Math.round(((monthly * 12 - annual) / (monthly * 12)) * 100);
  };

  return (
    <section className="premium-pricing">
      <div className="pricing-container">
        {/* Header */}
        <motion.div
          className="pricing-header"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="header-badge"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Sparkles className="badge-icon" />
            <span>Flexible Pricing Plans</span>
          </motion.div>

          <h2 className="pricing-title">
            Choose Your
            <span className="gradient-text"> Protection Level</span>
          </h2>

          <p className="pricing-subtitle">
            From startups to enterprises, we have the perfect plan to secure your digital assets
            against deepfake threats.
          </p>

          {/* Billing Toggle */}
          <motion.div
            className="billing-toggle"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className={billingCycle === 'monthly' ? 'active' : ''}>Monthly</span>
            <button
              className={`toggle-switch ${billingCycle === 'annual' ? 'active' : ''}`}
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
            >
              <span className="switch-slider"></span>
            </button>
            <span className={billingCycle === 'annual' ? 'active' : ''}>
              Annual
              <span className="savings-badge">Save up to 20%</span>
            </span>
          </motion.div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              className={`pricing-card ${plan.popular ? 'popular' : ''} ${hoveredPlan === index ? 'hovered' : ''}`}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredPlan(index)}
              onMouseLeave={() => setHoveredPlan(null)}
              style={{ '--plan-color': plan.color }}
            >
              {plan.popular && (
                <div className="popular-badge">
                  <Star className="badge-star" />
                  <span>Most Popular</span>
                </div>
              )}

              <div className="card-header">
                <div className="plan-icon-container">
                  <plan.icon className="plan-icon" />
                  <div className="icon-glow" style={{ backgroundColor: plan.color }} />
                </div>
                
                <div className="plan-meta">
                  <h3 className="plan-name">{plan.name}</h3>
                  <p className="plan-subtitle">{plan.subtitle}</p>
                </div>
              </div>

              <div className="pricing-info">
                <div className="price-container">
                  <span className="currency">$</span>
                  <span className="price">
                    {billingCycle === 'annual' ? plan.annualPrice : plan.monthlyPrice}
                  </span>
                  <span className="period">
                    {billingCycle === 'annual' ? '/year' : '/month'}
                  </span>
                </div>
                
                {billingCycle === 'annual' && (
                  <div className="savings-info">
                    Save {calculateSavings(plan.monthlyPrice, plan.annualPrice)}% annually
                  </div>
                )}
              </div>

              {/* Plan Limits */}
              <div className="plan-limits">
                <div className="limit-item">
                  <Zap className="limit-icon" />
                  <span>{plan.limits.detections} detections</span>
                </div>
                <div className="limit-item">
                  <Users className="limit-icon" />
                  <span>{plan.limits.users} users</span>
                </div>
                <div className="limit-item">
                  <Shield className="limit-icon" />
                  <span>{plan.limits.storage} storage</span>
                </div>
              </div>

              {/* Features List */}
              <div className="features-list">
                {plan.features.map((feature, featureIndex) => (
                  <motion.div
                    key={featureIndex}
                    className="feature-item"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: (index * 0.2) + (featureIndex * 0.05), duration: 0.4 }}
                    viewport={{ once: true }}
                  >
                    <Check className="check-icon" />
                    <span>{feature}</span>
                  </motion.div>
                ))}
              </div>

              {/* CTA Button */}
              <motion.button
                className={`plan-cta ${plan.popular ? 'primary' : 'secondary'}`}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>
                  {plan.name === 'Enterprise' ? 'Contact Sales' : 'Start Free Trial'}
                </span>
                <ArrowRight className="cta-icon" />
                <div className="btn-glow" style={{ backgroundColor: plan.color }} />
              </motion.button>

              <div className="card-glow" style={{ backgroundColor: plan.color }} />
            </motion.div>
          ))}
        </div>

        {/* Enterprise Contact */}
        <motion.div
          className="enterprise-contact"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="contact-content">
            <Crown className="contact-icon" />
            <div className="contact-text">
              <h3>Need a Custom Solution?</h3>
              <p>
                Get enterprise-grade protection with custom pricing, dedicated support,
                and tailored features for your organization.
              </p>
            </div>
            <motion.button
              className="contact-cta"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Schedule Consultation</span>
              <ArrowRight className="cta-icon" />
            </motion.button>
          </div>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          className="trust-indicators"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="trust-item">
            <Shield className="trust-icon" />
            <span>Enterprise Security</span>
          </div>
          <div className="trust-item">
            <Check className="trust-icon" />
            <span>99.9% Uptime SLA</span>
          </div>
          <div className="trust-item">
            <Users className="trust-icon" />
            <span>24/7 Support</span>
          </div>
          <div className="trust-item">
            <Star className="trust-icon" />
            <span>30-Day Money Back</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PremiumPricing;