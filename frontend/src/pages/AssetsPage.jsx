import React from 'react';
import { Link } from 'react-router-dom';
import { Coins, DollarSign, Shield, ExternalLink, ArrowRight, FileText } from 'lucide-react';
import { products } from '../data/mock';
import { Button } from '../components/ui/button';

const iconMap = {
  coins: Coins,
  'dollar-sign': DollarSign,
  shield: Shield,
};

const AssetsPage = () => {
  return (
    <main className="bg-black min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200">Assets</span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              Explore our range of decentralized, fully-backed digital gold assets.
              Each token represents value of real physical gold traded in global markets.
            </p>
          </div>
        </div>
      </section>

      {/* Assets Grid */}
      <section className="py-20 border-t border-amber-900/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-8">
            {products.map((asset, index) => {
              const Icon = iconMap[asset.icon] || Coins;
              const isEven = index % 2 === 0;
              
              return (
                <div
                  key={asset.id}
                  className="group relative bg-gradient-to-r from-amber-400/5 via-transparent to-amber-400/5 border border-amber-400/10 rounded-3xl overflow-hidden hover:border-amber-400/30 transition-all duration-500"
                >
                  <div className={`flex flex-col lg:flex-row ${!isEven ? 'lg:flex-row-reverse' : ''} items-center`}>
                    {/* Image/Visual Side */}
                    <div className="w-full lg:w-2/5 p-12 flex items-center justify-center relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-amber-400/10 to-transparent" />
                      <div className="relative w-40 h-40 rounded-3xl bg-gradient-to-br from-amber-400/20 to-amber-600/20 border border-amber-400/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                        <Icon className="w-20 h-20 text-amber-400" />
                      </div>
                    </div>

                    {/* Content Side */}
                    <div className="w-full lg:w-3/5 p-8 lg:p-12">
                      <div className="flex items-center gap-4 mb-4">
                        <span className="px-4 py-1.5 bg-amber-400/10 rounded-full text-amber-400 font-semibold">
                          {asset.symbol}
                        </span>
                        <span className="text-gray-500 text-sm">Gold Bucks Asset</span>
                      </div>

                      <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 group-hover:text-amber-400 transition-colors">
                        {asset.name}
                      </h2>

                      <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                        {asset.description}
                      </p>

                      <div className="grid grid-cols-2 gap-4 mb-8">
                        {asset.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center text-gray-300">
                            <div className="w-2 h-2 bg-amber-400 rounded-full mr-3" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-4">
                        <Button
                          className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-semibold group/btn"
                        >
                          Learn More
                          <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </Button>
                        {/* <Button
                          variant="outline"
                          className="border-amber-400/30 text-amber-400 hover:bg-amber-400/10"
                        >
                          <FileText className="mr-2 w-4 h-4" />
                          View Audit Report
                        </Button> */}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Transparency CTA */}
      <section className="py-20 border-t border-amber-900/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="bg-gradient-to-r from-amber-400/5 via-amber-400/10 to-amber-400/5 border border-amber-400/20 rounded-3xl p-12 text-center">
            <Shield className="w-16 h-16 text-amber-400 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">
              Transparency First
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
              All Gold Bucks assets are built on blockchain technology and transparent processes.
              View our transparency reports to verify our gold reserves.
            </p>
            <Link to="/transparency">
              <Button
                size="lg"
                variant="outline"
                className="border-amber-400/30 text-amber-400 hover:bg-amber-400/10 group"
              >
                View Transparency Reports
                <ExternalLink className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AssetsPage;
