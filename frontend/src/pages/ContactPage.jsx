import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send, MessageSquare, Building, User } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { toast } from 'sonner';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    inquiry: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message sent successfully! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', company: '', inquiry: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'contact@goldbucks.org',
      link: 'mailto:contact@goldbucks.org',
    },
    // {
    //   icon: Phone,
    //   title: 'Phone',
    //   value: '+1 (555) 123-4567',
    //   link: 'tel:+15551234567',
    // },
    {
      icon: MapPin,
      title: 'Operations Address',
      value: '30 N Gould St, Ste 4000, Sheridan, WY 82801, USA',
      link: null,
    },
  ];

  return (
    <main className="bg-black min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 left-1/4 w-64 h-64 bg-amber-400/5 rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200">Touch</span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              Have questions about our products or services? Our team is here to help.
              Reach out and we'll respond as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 border-t border-amber-900/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-white mb-8">Contact Information</h2>
              
              <div className="space-y-6 mb-12">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm mb-1">{info.title}</p>
                      {info.link ? (
                        <a href={info.link} className="text-white hover:text-amber-400 transition-colors">
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-white">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Office Hours */}
              <div className="bg-amber-400/5 border border-amber-400/10 rounded-2xl p-6">
                <h3 className="text-white font-semibold mb-4">Office Hours</h3>
                <div className="space-y-2 text-gray-400">
                  <p>Monday - Friday: 9:00 AM - 6:00 PM GMT</p>
                  <p>Saturday - Sunday: Closed</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="bg-gradient-to-b from-amber-400/5 to-transparent border border-amber-400/10 rounded-3xl p-8 md:p-10">
                <h2 className="text-2xl font-bold text-white mb-8">Send us a Message</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-gray-300">Full Name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Mike Johnson"
                          required
                          className="pl-10 bg-black/50 border-amber-400/20 text-white placeholder:text-gray-600 focus:border-amber-400/50"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-gray-300">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          required
                          className="pl-10 bg-black/50 border-amber-400/20 text-white placeholder:text-gray-600 focus:border-amber-400/50"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="company" className="text-gray-300">Company (Optional)</Label>
                      <div className="relative">
                        <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                        <Input
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Company Name"
                          className="pl-10 bg-black/50 border-amber-400/20 text-white placeholder:text-gray-600 focus:border-amber-400/50"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="inquiry" className="text-gray-300">Inquiry Type</Label>
                      <Select
                        value={formData.inquiry}
                        onValueChange={(value) => setFormData({ ...formData, inquiry: value })}
                      >
                        <SelectTrigger className="bg-black/50 border-amber-400/20 text-white focus:border-amber-400/50">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent className="bg-black border-amber-400/20">
                          <SelectItem value="general" className="text-white hover:bg-amber-400/10">General Inquiry</SelectItem>
                          <SelectItem value="sales" className="text-white hover:bg-amber-400/10">Sales & Partnerships</SelectItem>
                          <SelectItem value="support" className="text-white hover:bg-amber-400/10">Technical Support</SelectItem>
                          <SelectItem value="press" className="text-white hover:bg-amber-400/10">Press & Media</SelectItem>
                          <SelectItem value="careers" className="text-white hover:bg-amber-400/10">Careers</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-gray-300">Message</Label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3 w-5 h-5 text-gray-500" />
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="How can we help you?"
                        required
                        rows={5}
                        className="pl-10 bg-black/50 border-amber-400/20 text-white placeholder:text-gray-600 focus:border-amber-400/50 resize-none"
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-semibold shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 transition-all duration-300 group"
                  >
                    Send Message
                    <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      {/* <section className="py-20 border-t border-amber-900/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="bg-amber-400/5 border border-amber-400/10 rounded-3xl h-80 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-amber-400/50 mx-auto mb-4" />
              <p className="text-gray-500">Map Integration Placeholder</p>
              <p className="text-gray-600 text-sm">New York, NY, USA</p>
            </div>
          </div>
        </div>
      </section> */}
    </main>
  );
};

export default ContactPage;
