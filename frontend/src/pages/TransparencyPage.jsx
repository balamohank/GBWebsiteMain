import React from 'react';
import { Shield, FileText, CheckCircle, ExternalLink, Lock, Eye, Scale } from 'lucide-react';
import { faqs } from '../data/mock';
import { Button } from '../components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';

const TransparencyPage = () => {
  const reports = [
    {
      title: 'Monthly Reserve Report',
      date: 'August 2025',
      type: 'Attestation Report',
      auditor: 'Big Four Accounting Firm',
    },
    {
      title: 'Quarterly Audit Report',
      date: 'Q2 2025',
      type: 'Independent Audit',
      auditor: 'Big Four Accounting Firm',
    },
    {
      title: 'Annual Compliance Report',
      date: '2024',
      type: 'Regulatory Filing',
      auditor: 'Regulatory Authority',
    },
  ];

  const pillars = [
    {
      icon: Lock,
      title: 'Trust & Systems Focused',
      description: 'Leveraging intelligent automation to deliver seamless, transparent, and auditable operations.',
    },
    {
      icon: Eye,
      title: 'Full Transparency',
      description: 'Regular third-party audits and publicly available attestation reports verify our gold reserves.',
    },
    {
      icon: Scale,
      title: '1:1 Backing',
      description: 'Every token is backed by global market position and redeemable at any time.',
    },
  ];

  return (
    <main className="bg-black min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-amber-400/5 rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-400/20 to-amber-600/20 border border-amber-400/30 mb-8">
              <Shield className="w-10 h-10 text-amber-400" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Automation & <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200">Transparency</span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
                  Gold Bucks is built on a foundation of automation and end-to-end transparency, 
                  ensuring every process is streamlined, traceable, and verifiable across our digital asset ecosystem.
            </p>
          </div>
        </div>
      </section>

      {/* Trust Pillars */}
      <section className="py-20 border-t border-amber-900/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {pillars.map((pillar, index) => (
              <div
                key={index}
                className="group bg-gradient-to-b from-amber-400/5 to-transparent border border-amber-400/10 rounded-2xl p-8 text-center hover:border-amber-400/30 transition-all duration-500 hover:-translate-y-2"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-amber-400/10 to-amber-600/10 border border-amber-400/20 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <pillar.icon className="w-8 h-8 text-amber-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reports Section */}
      {/* <section className="py-20 border-t border-amber-900/20 bg-gradient-to-b from-amber-950/5 to-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm uppercase tracking-widest text-amber-400 mb-4">Verification</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white">Transparency Reports</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reports.map((report, index) => (
              <div
                key={index}
                className="group bg-black border border-amber-400/10 rounded-2xl p-8 hover:border-amber-400/30 transition-all duration-500"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-amber-400/10 flex items-center justify-center">
                    <FileText className="w-6 h-6 text-amber-400" />
                  </div>
                  <span className="px-3 py-1 bg-amber-400/10 rounded-full text-amber-400 text-xs font-medium">
                    {report.date}
                  </span>
                </div>

                <h4 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                  {report.title}
                </h4>
                <p className="text-gray-500 text-sm mb-4">{report.type}</p>
                <p className="text-gray-400 text-sm mb-6">Verified by: {report.auditor}</p>

                <Button
                  variant="outline"
                  className="w-full border-amber-400/20 text-amber-400 hover:bg-amber-400/10"
                >
                  View Report
                  <ExternalLink className="ml-2 w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Regulatory Framework */}
      {/* <section className="py-20 border-t border-amber-900/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-sm uppercase tracking-widest text-amber-400 mb-4">Compliance</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">Regulatory Framework</h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Gold Bucks operates within comprehensive regulatory frameworks,
                ensuring the highest standards of compliance and consumer protection.
              </p>

              <div className="space-y-4">
                {[
                  'Licensed digital asset custodian',
                  'Regular third-party audits',
                  'Segregated customer assets',
                  'Comprehensive AML/KYC procedures',
                  'Insurance coverage for stored assets',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center text-gray-300">
                    <CheckCircle className="w-5 h-5 text-amber-400 mr-3 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-amber-400/5 to-transparent border border-amber-400/10 rounded-3xl p-8">
              <h4 className="text-xl font-bold text-white mb-6">Regulatory Licenses</h4>
              <div className="space-y-4">
                {[
                  { region: 'United States', license: 'Digital Asset Trust Charter', year: '2022' },
                  { region: 'European Union', license: 'Virtual Asset Service Provider', year: '2023' },
                  { region: 'Singapore', license: 'Major Payment Institution', year: '2024' },
                ].map((license, idx) => (
                  <div key={idx} className="bg-black/50 border border-amber-900/20 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white font-medium">{license.region}</span>
                      <span className="text-amber-400 text-sm">{license.year}</span>
                    </div>
                    <p className="text-gray-500 text-sm">{license.license}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* FAQ Section */}
      <section className="py-20 border-t border-amber-900/20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm uppercase tracking-widest text-amber-400 mb-4">Support</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white">Frequently Asked Questions</h3>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-amber-400/5 border border-amber-400/10 rounded-xl px-6 data-[state=open]:border-amber-400/30"
              >
                <AccordionTrigger className="text-white hover:text-amber-400 text-left py-6 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-400 pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </main>
  );
};

export default TransparencyPage;
