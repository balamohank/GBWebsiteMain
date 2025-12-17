import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase } from 'lucide-react';
import { Button } from '../ui/button';

const CTASection = () => {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-400/5 rounded-full blur-3xl" />
        <div className="absolute top-0 left-0 w-96 h-96 bg-amber-400/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-400/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="relative rounded-3xl border border-amber-400/20 overflow-hidden">
          {/* Inner Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-amber-400/5 via-transparent to-amber-400/5" />
          
          <div className="relative p-12 md:p-16 text-center">
            {/* Icon */}
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-400/20 to-amber-600/20 border border-amber-400/30 mb-8">
              <Briefcase className="w-10 h-10 text-amber-400" />
            </div>

            {/* Content */}
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Build a More Open, Trusted and
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200"> Transparent Financial System</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
              Join Gold Bucks and be part of the future of digital gold infrastructure.
              We're building the bridge between traditional value and blockchain technology.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/about">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-amber-400/30 text-amber-400 hover:bg-amber-400/10 px-8"
                >
                  View Careers
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-semibold px-8 shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 transition-all duration-300 group"
                >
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
