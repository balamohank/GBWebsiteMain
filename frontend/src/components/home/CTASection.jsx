import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase } from 'lucide-react';
import { Button } from '../ui/button';

const CTASection = () => {
  return (
    <section className="cta">
      {/* Background Elements */}
      <div className="cta__bg">
        <div className="cta__bg-circle cta__bg-circle--center" />
        <div className="cta__bg-circle cta__bg-circle--tl" />
        <div className="cta__bg-circle cta__bg-circle--br" />
      </div>

      <div className="container" style={{ position: 'relative' }}>
        <div className="cta__card">
          <div className="cta__card-bg" />
          
          <div className="cta__content">
            <div className="cta__icon">
              <Briefcase />
            </div>

            <h2 className="cta__title">
              Build a More Open, Trusted and
              <span className="text-gold-gradient"> Transparent Financial System</span>
            </h2>
            <p className="cta__desc">
              Join Gold Bucks and be part of the future of digital gold infrastructure.
              We're building the bridge between traditional value and blockchain technology.
            </p>

            <div className="cta__buttons">
              <Link to="/about">
                <Button size="lg" variant="outline" className="btn-outline btn-lg">
                  View Careers
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" className="btn-primary btn-lg group">
                  Contact Us
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
