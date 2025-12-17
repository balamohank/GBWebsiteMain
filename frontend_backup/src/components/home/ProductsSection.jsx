import React from 'react';
import { Link } from 'react-router-dom';
import { Coins, DollarSign, Shield, ArrowRight } from 'lucide-react';
import { products } from '../../data/mock';
import { Button } from '../ui/button';

const iconMap = {
  coins: Coins,
  'dollar-sign': DollarSign,
  shield: Shield,
};

const ProductsSection = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-black via-amber-950/5 to-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm uppercase tracking-widest text-amber-400 mb-4">
            Our Digital Assets
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Regulated, Fully-Backed
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200"> Digital Gold</span>
          </h3>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Gold Bucks-issued digital assets are backed by 1:1 physical gold reserves,
            held in LBMA-certified vaults with issuance overseen by leading regulators.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => {
            const Icon = iconMap[product.icon] || Coins;
            return (
              <div
                key={product.id}
                className="group relative bg-gradient-to-b from-amber-400/5 to-transparent border border-amber-400/10 rounded-2xl p-8 hover:border-amber-400/30 transition-all duration-500 hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-2xl bg-amber-400/5 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
                
                <div className="relative">
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-amber-400/20 to-amber-600/20 border border-amber-400/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-8 h-8 text-amber-400" />
                  </div>

                  {/* Symbol Badge */}
                  <div className="inline-block px-3 py-1 bg-amber-400/10 rounded-full text-amber-400 text-xs font-medium mb-4">
                    {product.symbol}
                  </div>

                  {/* Content */}
                  <h4 className="text-2xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors">
                    {product.name}
                  </h4>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {product.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-black/50 border border-amber-900/20 rounded-full text-gray-400 text-xs"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Link */}
                  <Link
                    to="/products"
                    className="inline-flex items-center text-amber-400 font-medium group/link"
                  >
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Transparency CTA */}
        <div className="mt-16 text-center">
          <Link to="/transparency">
            <Button
              variant="outline"
              className="border-amber-400/30 text-amber-400 hover:bg-amber-400/10 group"
            >
              <Shield className="mr-2 w-4 h-4" />
              Gold Bucks Fosters Trust Through Verification
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
