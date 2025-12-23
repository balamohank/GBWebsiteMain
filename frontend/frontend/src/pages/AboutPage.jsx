import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, User, Target, Shield, Globe } from 'lucide-react';
import { team, timeline, stats, companyInfo } from '../data/mock';
import { Button } from '../components/ui/button';

const AboutPage = () => {
  return (
    <main className="bg-black min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/3 w-[600px] h-[600px] bg-amber-400/5 rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200">Gold Bucks</span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              {companyInfo.description}
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 border-t border-amber-900/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-sm uppercase tracking-widest text-amber-400 mb-4">Our Mission</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Democratizing Access to <span className="text-amber-400">Gold</span>
              </h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                Gold Bucks was founded with a vision to bridge the gap between traditional
                precious metals and modern blockchain technology. We believe everyone
                deserves access to the stability and security of gold.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                Our platform enables anyone to trade, hold, and transfer gold digitally,
                while maintaining the security and backing of gold position  hedged in
                Global Markets.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: Target, title: 'Our Vision', desc: 'Making gold accessible to everyone through blockchain technology' },
                { icon: Shield, title: 'Security First', desc: 'Enterprise-grade security with full regulatory compliance' },
                { icon: Globe, title: 'Global Reach', desc: 'Serving customers across 10+ countries worldwide' },
                { icon: User, title: 'User Focused', desc: 'Building products that prioritize user experience' },
              ].map((item, idx) => (
                <div key={idx} className="bg-amber-400/5 border border-amber-400/10 rounded-2xl p-6 hover:border-amber-400/30 transition-all duration-300">
                  <item.icon className="w-8 h-8 text-amber-400 mb-4" />
                  <h4 className="text-white font-semibold mb-2">{item.title}</h4>
                  <p className="text-gray-500 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-t border-amber-900/20 bg-gradient-to-b from-amber-950/5 to-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-500 text-sm uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 border-t border-amber-900/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm uppercase tracking-widest text-amber-400 mb-4">Our Journey</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white">Company Timeline</h3>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-gradient-to-b from-amber-400/50 via-amber-400/20 to-transparent hidden md:block" />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div
                  key={item.year}
                  className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="bg-amber-400/5 border border-amber-400/10 rounded-2xl p-6 hover:border-amber-400/30 transition-all duration-300">
                      <span className="text-amber-400 font-bold text-xl">{item.year}</span>
                      <h4 className="text-white font-semibold text-lg mt-2 mb-3">{item.title}</h4>
                      <p className="text-gray-400">{item.description}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex w-2/12 justify-center">
                    <div className="w-4 h-4 bg-amber-400 rounded-full border-4 border-black" />
                  </div>
                  <div className="hidden md:block w-5/12" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      {/* <section className="py-20 border-t border-amber-900/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm uppercase tracking-widest text-amber-400 mb-4">Leadership</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white">Our Team</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member) => (
              <div
                key={member.id}
                className="group bg-gradient-to-b from-amber-400/5 to-transparent border border-amber-400/10 rounded-2xl p-8 text-center hover:border-amber-400/30 transition-all duration-500 hover:-translate-y-2"
              >
                {/* Avatar Placeholder */}{/*
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-amber-400/20 to-amber-600/20 border border-amber-400/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <User className="w-12 h-12 text-amber-400/50" />
                </div>

                <h4 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                  {member.name}
                </h4>
                <p className="text-amber-400/70 text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* CTA Section */}
      <section className="py-20 border-t border-amber-900/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Join Our Team
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
            We're always looking for talented individuals to join our mission
            of revolutionizing the gold industry.
          </p>
          <Link to="/contact">
            <Button
              size="lg"
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-semibold px-8 shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 transition-all duration-300 group"
            >
              View Open Positions
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
