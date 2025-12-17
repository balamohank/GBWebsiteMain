import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Layers, RefreshCw, Building, ArrowRight } from 'lucide-react';
import { services } from '../../data/mock';

const iconMap = {
  'trending-up': TrendingUp,
  layers: Layers,
  'refresh-cw': RefreshCw,
  building: Building,
};

const ServicesSection = () => {
  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm uppercase tracking-widest text-amber-400 mb-4">
            Designed for Enterprises
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white">
            A Suite of Regulated
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200"> Gold Products</span>
          </h3>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || TrendingUp;
            const isLarge = index === 0;
            
            return (
              <Link
                key={service.id}
                to={service.link}
                className={`group relative overflow-hidden rounded-2xl border border-amber-400/10 hover:border-amber-400/30 transition-all duration-500 ${
                  isLarge ? 'md:row-span-2' : ''
                }`}
              >
                {/* Background */}
                <div className={`absolute inset-0 bg-gradient-to-br from-amber-400/5 via-transparent to-amber-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div className={`relative p-8 ${isLarge ? 'h-full flex flex-col' : ''}`}>
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-400/10 to-amber-600/10 border border-amber-400/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-amber-400/40 transition-all duration-300">
                    <Icon className="w-7 h-7 text-amber-400" />
                  </div>

                  {/* Subtitle */}
                  <p className="text-amber-400/70 text-sm font-medium mb-2">
                    {service.subtitle}
                  </p>

                  {/* Title */}
                  <h4 className="text-2xl font-bold text-white mb-4 group-hover:text-amber-400 transition-colors">
                    {service.title}
                  </h4>

                  {/* Description */}
                  <p className={`text-gray-400 leading-relaxed ${isLarge ? 'flex-grow' : ''}`}>
                    {service.description}
                  </p>

                  {/* Arrow */}
                  <div className="mt-6 flex items-center text-amber-400 font-medium">
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </div>

                {/* Decorative Elements */}
                {isLarge && (
                  <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-tl from-amber-400/10 to-transparent rounded-tl-full opacity-50" />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
