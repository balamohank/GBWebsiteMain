import React from 'react';
import { Link } from 'react-router-dom';
import { Coins, DollarSign, Shield, ArrowRight } from 'lucide-react';
import { products } from '../../data/mock';
import { Button } from '../ui/button';
import FlipCard from '../ui/FlipCard';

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

        {/* Products Grid with Flip Cards */}
        <div className="flex flex-wrap justify-center gap-8 mb-16">
          {products.map((product) => {
            const Icon = iconMap[product.icon] || Coins;
            return (
              <FlipCard
                key={product.id}
                icon={Icon}
                symbol={product.symbol}
                title={product.name}
                description={product.description}
                features={product.features}
              />
            );
          })}
        </div>

        {/* Transparency CTA */}
        <div className="text-center">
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
