import React from 'react';
import { Link } from 'react-router-dom';
import { Coins, DollarSign, Shield, TrendingUp, Layers, RefreshCw, ArrowRight, CheckCircle } from 'lucide-react';
import { products, services } from '../data/mock';
import { Button } from '../components/ui/button';

const iconMap = {
  coins: Coins,
  'dollar-sign': DollarSign,
  shield: Shield,
  'trending-up': TrendingUp,
  layers: Layers,
  'refresh-cw': RefreshCw,
};

const ProductsPage = () => {
  return (
    <main className="bg-black min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-400/5 rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200">Products</span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              Discover our suite of automated blockchain products designed for individuals and enterprises.
              From digital gold tokens to institutional custody solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Digital Assets Section */}
      <section className="py-20 border-t border-amber-900/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-sm uppercase tracking-widest text-amber-400 mb-4">Digital Assets</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white">Gold Bucks-Flagship Tokens</h3>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {products.map((product) => {
              const Icon = iconMap[product.icon] || Coins;
              return (
                <div
                  key={product.id}
                  className="group bg-gradient-to-b from-amber-400/5 to-transparent border border-amber-400/10 rounded-2xl p-8 hover:border-amber-400/30 transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-amber-400/20 to-amber-600/20 border border-amber-400/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-8 h-8 text-amber-400" />
                    </div>
                    <span className="px-3 py-1 bg-amber-400/10 rounded-full text-amber-400 text-sm font-medium">
                      {product.symbol}
                    </span>
                  </div>

                  <h4 className="text-2xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors">
                    {product.name}
                  </h4>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="space-y-3">
                    {product.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-gray-300">
                        <CheckCircle className="w-4 h-4 text-amber-400 mr-3 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 border-t border-amber-900/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-sm uppercase tracking-widest text-amber-400 mb-4">Enterprise Solutions</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white">Infrastructure Services</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service) => {
              const Icon = iconMap[service.icon] || TrendingUp;
              return (
                <div
                  key={service.id}
                  className="group relative bg-gradient-to-br from-amber-400/5 to-transparent border border-amber-400/10 rounded-2xl p-8 hover:border-amber-400/30 transition-all duration-500"
                >
                  <div className="flex items-start gap-6">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-400/10 to-amber-600/10 border border-amber-400/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-7 h-7 text-amber-400" />
                    </div>
                    <div>
                      <p className="text-amber-400/70 text-sm font-medium mb-1">{service.subtitle}</p>
                      <h4 className="text-xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors">
                        {service.title}
                      </h4>
                      <p className="text-gray-400 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t border-amber-900/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
            Contact our team to learn how Gold Bucks can help your enterprise
            build blockchain-powered gold solutions.
          </p>
          <Link to="/contact">
            <Button
              size="lg"
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-semibold px-8 shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 transition-all duration-300 group"
            >
              Contact Sales
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default ProductsPage;
