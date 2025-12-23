import React from 'react';
import { CheckCircle, ShieldCheck, Zap, Globe } from 'lucide-react';
import { features } from '../../data/mock';

const iconMap = {
  'check-circle': CheckCircle,
  'shield-check': ShieldCheck,
  zap: Zap,
  globe: Globe,
};

const FeaturesSection = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-black via-amber-950/5 to-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm uppercase tracking-widest text-amber-400 mb-4">
            Trust and Transparency
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Technology Built Within
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200"> Regulatory Frameworks</span>
          </h3>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Gold Bucks maintains the highest commitments to regulation, compliance,
            and transparency in the industry.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon] || CheckCircle;
            return (
              <div
                key={feature.id}
                className="group text-center p-8 rounded-2xl bg-gradient-to-b from-amber-400/5 to-transparent border border-amber-400/10 hover:border-amber-400/30 transition-all duration-500 hover:-translate-y-2"
              >
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-amber-400/10 to-amber-600/10 border border-amber-400/20 mb-6 group-hover:scale-110 group-hover:border-amber-400/40 transition-all duration-300">
                  <Icon className="w-8 h-8 text-amber-400" />
                </div>

                {/* Content */}
                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors">
                  {feature.title}
                </h4>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
