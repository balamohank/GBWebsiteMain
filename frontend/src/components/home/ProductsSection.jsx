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
    <section className="products">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="label">Our Digital Assets</h2>
          <h3 className="heading-lg">
            Regulated, Fully-Backed
            <span className="text-gold-gradient"> Digital Gold</span>
          </h3>
          <p className="text-body" style={{ maxWidth: '42rem', margin: '1.5rem auto 0' }}>
            Gold Bucks-issued digital assets are backed by 1:1 physical gold reserves,
            held in LBMA-certified vaults with issuance overseen by leading regulators.
          </p>
        </div>

        {/* Products Grid with Flip Cards */}
        <div className="products__grid">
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
        <div className="products__cta">
          <Link to="/transparency">
            <Button variant="outline" className="btn-outline group">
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
