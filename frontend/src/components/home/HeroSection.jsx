import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '../ui/button';
import { companyInfo } from '../../data/mock';

const HeroSection = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      container.style.setProperty('--mouse-x', `${x}%`);
      container.style.setProperty('--mouse-y', `${y}%`);
    };

    container.addEventListener('mousemove', handleMouseMove);
    return () => container.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      ref={containerRef}
      className="hero"
      style={{ '--mouse-x': '50%', '--mouse-y': '50%' }}
    >
      {/* Background Effects */}
      <div className="hero__bg">
        <div
          className="hero__bg-gradient"
          style={{
            background: `radial-gradient(circle at var(--mouse-x) var(--mouse-y), rgba(251, 191, 36, 0.15) 0%, transparent 50%)`
          }}
        />
        <div className="hero__bg-grid" />
        
        {/* Floating particles */}
        <div className="hero__particles">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="hero__particle animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="hero__content">
        {/* Badge */}
        <div className="hero__badge animate-fade-in">
          <Sparkles className="hero__badge-icon" />
          <span className="hero__badge-text">Blockchain-Powered Gold Infrastructure</span>
        </div>

        {/* Main Headline */}
        <h1 className="hero__title animate-slide-up">
          <span className="text-gold-gradient">{companyInfo.tagline}</span>
        </h1>

        {/* Subheadline */}
        <p className="hero__subtitle animate-slide-up delay-200">
          Global leaders use Gold Bucks to build their blockchain and digital gold solutions. 
          Regulated, transparent, and fully backed.
        </p>

        {/* CTA Buttons */}
        <div className="hero__cta animate-slide-up delay-400">
          <Link to="/contact">
            <Button size="lg" className="btn-primary btn-lg group">
              Get in Touch
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Link to="/products">
            <Button variant="outline" size="lg" className="btn-outline btn-lg">
              Explore Products
            </Button>
          </Link>
        </div>

        {/* Scroll Indicator */}
        <div className="hero__scroll animate-bounce">
          <div className="hero__scroll-indicator">
            <div className="hero__scroll-dot animate-scroll" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
