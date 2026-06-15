import axios from 'axios';
import { Heart, Handshake, DollarSign, Mail, Phone, MapPin, Send, Globe, Users, Sparkles } from 'lucide-react';
import { useState } from 'react';

const ways = [
  {
    icon: Heart,
    title: 'Join Movement',
    description: 'Become part of our global community of changemakers making a real difference.',
    action: 'Join Now',
    color: 'from-rose-500 to-pink-500',
  },
  {
    icon: Handshake,
    title: 'Partner With Us',
    description: 'Collaborate to scale impact and create sustainable solutions worldwide.',
    action: 'Become a Partner',
    color: 'from-[#00B4AA] to-[#008C86]',
  },
  {
    icon: DollarSign,
    title: 'Support Our Mission',
    description: 'Help fund sustainable development projects and community initiatives globally.',
    action: 'Make an Impact',
    color: 'from-amber-500 to-orange-500',
  },
];

const donationOptions = [
  { label: 'One-time', amount: '$100', impact: 'Supports 1 community project' },
  { label: 'Monthly', amount: '$50/mo', impact: 'Sustains ongoing initiatives' },
  { label: 'Sponsor a Project', amount: 'Custom', impact: 'Direct project impact' },
  { label: 'Corporate Partnership', amount: 'Custom', impact: 'Large-scale change' },
];

const form_access_key = import.meta.env.VITE_FORM_ACCESS_KEY;

const Form = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: '',
    message: '',
  });

  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = new FormData();
    data.append('access_key', form_access_key);
    data.append('name', formData.name);
    data.append('email', formData.email);
    data.append('phone', formData.phone);
    data.append('interest', formData.interest);
    data.append('message', formData.message);

    try {
      const res = await axios.post('https://api.web3forms.com/submit', data);
      if (res.data.success) {
        alert('Thank you for reaching out! We\'ll get back to you soon.');
        setFormData({ name: '', email: '', phone: '', interest: '', message: '' });
      } else {
        alert(`Failed: ${res.data.message}`);
      }
    } catch (error) {
      alert('Submission error. Please try again.');
    }
  };

  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-[#0A0F1A] via-[#0F2027] to-[#1A2A35] relative overflow-hidden">
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-64 h-64 bg-[#00B4AA] rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#2C5364] rounded-full blur-3xl animate-pulse delay-300"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#00B4AA]/30 rounded-full blur-3xl animate-pulse delay-700"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-[15%] w-1.5 h-1.5 bg-[#00B4AA] rounded-full animate-ping"></div>
        <div className="absolute top-40 right-[10%] w-2 h-2 bg-[#4FD1C5]/60 rounded-full animate-ping delay-500"></div>
        <div className="absolute bottom-32 left-[20%] w-1.5 h-1.5 bg-[#00B4AA]/40 rounded-full animate-ping delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="bg-white/10 backdrop-blur-sm px-4 py-1 rounded-full border border-[#00B4AA]/30">
              <p className="text-sm text-[#00B4AA] font-semibold tracking-wide">JOIN THE MOVEMENT</p>
            </div>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Get{' '}
            <span className="bg-gradient-to-r from-[#00B4AA] to-[#4FD1C5] bg-clip-text text-transparent">
              Involved
            </span>
          </h2>
          
          <div className="w-24 h-1 bg-gradient-to-r from-[#00B4AA] to-[#4FD1C5] mx-auto rounded-full mb-6"></div>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Join us in creating a sustainable future. Every action counts, and together we can make a lasting global impact.
          </p>
        </div>

        {/* Ways to Get Involved */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {ways.map((way, index) => {
            const Icon = way.icon;
            return (
              <div
                key={index}
                className="group bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-[#00B4AA]/30 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 text-center"
              >
                <div className={`bg-gradient-to-br ${way.color} w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <Icon className="w-10 h-10 text-white" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{way.title}</h3>
                <p className="text-gray-300 leading-relaxed mb-6">{way.description}</p>
                <button className="w-full bg-gradient-to-r from-[#00B4AA] to-[#008C86] text-white px-6 py-3 rounded-full font-medium hover:shadow-lg hover:shadow-[#00B4AA]/30 transition-all duration-300">
                  {way.action}
                </button>
              </div>
            );
          })}
        </div>

        {/* Contact Form & Info */}
        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Contact Form */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            <h3 className="text-3xl font-bold text-white mb-8">Contact Us</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2 capitalize">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:border-[#00B4AA] focus:ring-2 focus:ring-[#00B4AA]/20 outline-none transition-all"
                  placeholder="Your full name"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:border-[#00B4AA] focus:ring-2 focus:ring-[#00B4AA]/20 outline-none transition-all"
                  placeholder="your@email.com"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Phone Number
                </label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:border-[#00B4AA] focus:ring-2 focus:ring-[#00B4AA]/20 outline-none transition-all"
                  placeholder="+1234567890"
                />
              </div>

              {/* Interest */}
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  I'm interested in
                </label>
                <select
                  name="interest"
                  value={formData.interest}
                  onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:border-[#00B4AA] focus:ring-2 focus:ring-[#00B4AA]/20 outline-none transition-all"
                >
                  <option value="" className="bg-[#0F2027]">Select an option</option>
                  <option value="volunteer" className="bg-[#0F2027]">Join Movement</option>
                  <option value="partner" className="bg-[#0F2027]">Partnership</option>
                  <option value="donate" className="bg-[#0F2027]">Support Mission</option>
                  <option value="youth" className="bg-[#0F2027]">Youth Programs</option>
                  <option value="other" className="bg-[#0F2027]">Other</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:border-[#00B4AA] focus:ring-2 focus:ring-[#00B4AA]/20 outline-none transition-all resize-none"
                  placeholder="Tell us more about your interest..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#00B4AA] to-[#008C86] text-white px-6 py-4 rounded-full font-semibold hover:shadow-lg hover:shadow-[#00B4AA]/30 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                <span>Send Message</span>
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>

          {/* Right Side - Donation & Contact Info */}
          <div className="space-y-8">
            
            {/* Donation Section */}
            <div className="bg-gradient-to-br from-[#00B4AA]/20 to-[#2C5364]/20 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h3 className="text-3xl font-bold text-white mb-4">Why Support Us?</h3>
              <p className="text-gray-300 mb-8 leading-relaxed">
                Your support helps fund sustainable development projects, community initiatives, 
                and youth innovation programs that create lasting global impact.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                {donationOptions.map((option, index) => (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:bg-white/20 hover:border-[#00B4AA]/50 transition-all cursor-pointer group"
                  >
                    <div className="text-xs text-[#00B4AA] font-medium mb-1">{option.label}</div>
                    <div className="text-xl font-bold text-white mb-1">{option.amount}</div>
                    <div className="text-xs text-gray-400">{option.impact}</div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 text-center">
                <p className="text-gray-400 text-xs flex items-center justify-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#00B4AA]" />
                  100% goes to impact programs
                </p>
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              <div className="space-y-5">
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-br from-[#00B4AA]/20 to-[#2C5364]/20 p-3 rounded-xl">
                    <Mail className="w-6 h-6 text-[#00B4AA]" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-300 mb-1">Email</div>
                    <a href="mailto:info@worldzenithlife.com" className="text-gray-400 hover:text-[#00B4AA] transition-colors text-sm">
                      info@worldzenithlife.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-br from-[#00B4AA]/20 to-[#2C5364]/20 p-3 rounded-xl">
                    <Phone className="w-6 h-6 text-[#00B4AA]" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-300 mb-1">Phone</div>
                    <p className="text-gray-400 text-sm">+1 (555) 123-4567</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-br from-[#00B4AA]/20 to-[#2C5364]/20 p-3 rounded-xl">
                    <MapPin className="w-6 h-6 text-[#00B4AA]" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-300 mb-1">Global Headquarters</div>
                    <p className="text-gray-400 text-sm">Connecting changemakers worldwide</p>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <div className="flex justify-around">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">65+</div>
                    <div className="text-xs text-gray-400">Countries</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">25K+</div>
                    <div className="text-xs text-gray-400">Members</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">5M+</div>
                    <div className="text-xs text-gray-400">Lives Impacted</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Form;