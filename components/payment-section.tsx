'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Check, Lock } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '$99',
    billing: 'per month',
    description: 'Perfect for small teams',
    features: [
      'Up to 10 job postings',
      'Basic analytics',
      'Email support',
      '30 days listing duration',
      'Featured in search (1x)',
    ],
  },
  {
    name: 'Professional',
    price: '$299',
    billing: 'per month',
    description: 'For growing companies',
    features: [
      'Unlimited job postings',
      'Advanced analytics',
      'Priority support',
      '90 days listing duration',
      'Featured in search (5x)',
      'Team management',
      'API access',
    ],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    billing: 'contact us',
    description: 'For large organizations',
    features: [
      'Everything in Professional',
      'Dedicated account manager',
      'Custom integrations',
      'White-label options',
      '24/7 phone support',
      'SLA guarantee',
      'Recruitment tools',
    ],
  },
];

const cardLogos = {
  uzcard: {
    name: 'Uzcard',
    pattern: /^8600/,
    color: '#00B4D8',
  },
  humo: {
    name: 'Humo',
    pattern: /^9860/,
    color: '#FF6B35',
  },
};

export default function PaymentSection() {
  const [cardNumber, setCardNumber] = useState('');
  const [selectedCard, setSelectedCard] = useState<string | null>(null);

  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\s/g, '');
    setCardNumber(value);

    // Detect card type
    if (cardLogos.uzcard.pattern.test(value)) {
      setSelectedCard('uzcard');
    } else if (cardLogos.humo.pattern.test(value)) {
      setSelectedCard('humo');
    } else {
      setSelectedCard(null);
    }
  };

  return (
    <section className="relative py-20 px-4 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.1) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
          animate={{
            x: [0, 30, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Simple, Transparent <span className="text-primary">Pricing</span>
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Choose the perfect plan for your business. Always flexible, no hidden fees.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Pricing Cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {plans.map((plan, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.02 }}
                className={`relative p-8 rounded-2xl backdrop-blur-xl border transition-all duration-300 ${
                  plan.highlighted
                    ? 'bg-gradient-to-br from-primary/20 to-primary-accent/20 border-primary/50 shadow-lg shadow-primary/20'
                    : 'bg-secondary/30 border-primary/20 hover:border-primary/40'
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-primary to-primary-accent text-background px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-foreground/60 text-sm">{plan.description}</p>
                </div>

                <div className="mb-6">
                  <span className="text-4xl font-bold text-primary">
                    {plan.price}
                  </span>
                  <span className="text-foreground/60 ml-2">{plan.billing}</span>
                </div>

                <button
                  className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-300 mb-6 ${
                    plan.highlighted
                      ? 'bg-gradient-to-r from-primary to-primary-accent text-background hover:shadow-lg hover:shadow-primary/30'
                      : 'border-2 border-primary/50 text-primary hover:bg-primary/10'
                  }`}
                >
                  Get Started
                </button>

                <ul className="space-y-3">
                  {plan.features.map((feature, fdx) => (
                    <motion.li
                      key={fdx}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: fdx * 0.05 }}
                      className="flex items-center gap-3 text-foreground/80 text-sm"
                    >
                      <Check className="w-5 h-5 text-primary flex-shrink-0" />
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>

          {/* Payment Modal Interface */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="sticky top-20">
              <div className="p-8 rounded-2xl bg-gradient-to-br from-secondary/50 to-secondary/30 backdrop-blur-xl border border-primary/30">
                <h3 className="text-2xl font-bold text-foreground mb-6">
                  Payment Method
                </h3>

                {/* Card Input */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-foreground/80 mb-3">
                    Card Number
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={handleCardChange}
                      placeholder="8600 XXXX XXXX XXXX"
                      maxLength="16"
                      className="w-full px-4 py-3 bg-secondary/50 border border-primary/30 rounded-lg text-foreground placeholder-foreground/40 focus:outline-none focus:border-primary/70 transition-colors duration-300"
                    />

                    {/* Card Logo Display */}
                    <AnimatePresence>
                      {selectedCard && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          className="absolute right-4 top-1/2 -translate-y-1/2"
                        >
                          <div
                            className="px-3 py-1 rounded-md text-sm font-semibold text-white"
                            style={{
                              backgroundColor:
                                cardLogos[selectedCard as keyof typeof cardLogos]
                                  .color,
                            }}
                          >
                            {
                              cardLogos[selectedCard as keyof typeof cardLogos]
                                .name
                            }
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <p className="text-xs text-foreground/50 mt-2">
                    8600 - Uzcard | 9860 - Humo
                  </p>
                </div>

                {/* Cardholder Name */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-foreground/80 mb-3">
                    Cardholder Name
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-4 py-3 bg-secondary/50 border border-primary/30 rounded-lg text-foreground placeholder-foreground/40 focus:outline-none focus:border-primary/70 transition-colors duration-300"
                  />
                </div>

                {/* Expiry and CVV */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div>
                    <label className="block text-sm font-medium text-foreground/80 mb-3">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full px-4 py-3 bg-secondary/50 border border-primary/30 rounded-lg text-foreground placeholder-foreground/40 focus:outline-none focus:border-primary/70 transition-colors duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground/80 mb-3">
                      CVV
                    </label>
                    <input
                      type="text"
                      placeholder="XXX"
                      maxLength="3"
                      className="w-full px-4 py-3 bg-secondary/50 border border-primary/30 rounded-lg text-foreground placeholder-foreground/40 focus:outline-none focus:border-primary/70 transition-colors duration-300"
                    />
                  </div>
                </div>

                {/* Payment Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-gradient-to-r from-primary to-primary-accent text-background font-semibold rounded-lg flex items-center justify-center gap-2 glow-pulse hover:shadow-lg transition-shadow duration-300"
                >
                  <Lock className="w-5 h-5" />
                  Complete Payment
                </motion.button>

                {/* Security Info */}
                <div className="mt-6 p-4 rounded-lg bg-primary/5 border border-primary/20 flex items-start gap-3">
                  <Lock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-foreground/70">
                    Your payment is secured with SSL encryption. We never store
                    your full card details.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
