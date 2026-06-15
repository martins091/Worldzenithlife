import { useState, useEffect } from 'react';
import { Sparkles, Zap, Users, Globe2, ArrowRight, PlayCircle, Heart, Shield, Lightbulb, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AboutUsSection = () => {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const [activeQuote, setActiveQuote] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveQuote((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const quotes = [
    {
      text: "We connect passionate changemakers with global opportunities, ensuring lasting impact and sustainable growth.",
      author: "Our Mission"
    },
    {
      text: "Sustainability is business. We make global impact simple, efficient, and transformative.",
      author: "Our Approach"
    },
    {
      text: "From local communities to global reach, we build trusted partnerships that scale across continents.",
      author: "Our Vision"
    }
  ];

  const features = [
    {
      icon: Globe2,
      title: "Global Network",
      description: "Connected across 65+ countries with verified partners and changemakers worldwide.",
      color: "from-blue-500 to-cyan-400"
    },
    {
      icon: Zap,
      title: "Fast & Efficient",
      description: "Streamlined processes that maximize impact and reduce time to results.",
      color: "from-amber-500 to-orange-500"
    },
    {
      icon: Users,
      title: "Community First",
      description: "Building strong relationships with communities at the heart of everything we do.",
      color: "from-[#00B4AA] to-[#008C86]"
    },
    {
      icon: Heart,
      title: "Impact Driven",
      description: "Measurable results that create lasting positive change globally.",
      color: "from-rose-500 to-pink-500"
    },
    {
      icon: Shield,
      title: "Sustainable Future",
      description: "Committed to environmental and social sustainability in all initiatives.",
      color: "from-emerald-500 to-teal-500"
    },
    {
      icon: Lightbulb,
      title: "Innovation Focus",
      description: "Cutting-edge solutions for today's most pressing global challenges.",
      color: "from-purple-500 to-indigo-500"
    }
  ];

  return (
    <div className='relative bg-gradient-to-br from-[#0A0F1A] via-[#0F2027] to-[#1A2A35] overflow-hidden'>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div 
          className="absolute top-20 left-10 w-96 h-96 bg-[#00B4AA] rounded-full blur-3xl"
          style={{ transform: `translateY(${scrollY * 0.1}px)` }}
        ></div>
        <div 
          className="absolute bottom-20 right-10 w-[32rem] h-[32rem] bg-[#2C5364] rounded-full blur-3xl"
          style={{ transform: `translateY(${-scrollY * 0.15}px)` }}
        ></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#00B4AA]/30 rounded-full blur-3xl animate-pulse"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-[15%] w-1.5 h-1.5 bg-[#00B4AA] rounded-full animate-ping"></div>
        <div className="absolute top-40 right-[10%] w-2 h-2 bg-[#4FD1C5]/60 rounded-full animate-ping delay-500"></div>
        <div className="absolute bottom-32 left-[20%] w-1.5 h-1.5 bg-[#00B4AA]/40 rounded-full animate-ping delay-1000"></div>
        <div className="absolute top-60 right-[25%] w-1 h-1 bg-[#2C5364] rounded-full animate-ping delay-700"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Hero Section */}
        <div className="py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* Left Content */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-[#00B4AA]/30">
                <Sparkles className="w-4 h-4 text-[#00B4AA]" />
                <span className="text-white text-sm font-medium">Worldzenithlife</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                Building a{' '}
                <span className="bg-gradient-to-r from-[#00B4AA] to-[#4FD1C5] bg-clip-text text-transparent">
                  Sustainable Future
                </span>
                <span className="block text-white/70 mt-2">Global Impact · Local Action</span>
              </h1>

              <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
                <p>
                  Worldzenithlife is committed to driving sustainable development and creating 
                  lasting impact across communities worldwide.
                </p>
                <p>
                  We work directly with local communities, global partners, and changemakers to 
                  ensure meaningful change, measurable results, and sustainable growth.
                </p>
                <p className="font-medium text-[#00B4AA]">
                  Our goal is simple: make global impact accessible, effective, and transformative.
                </p>
              </div>

              {/* Stats Row */}
              <div className="flex flex-wrap gap-6 pt-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[#00B4AA]" />
                  <span className="text-white text-sm">85+ Active Projects</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#00B4AA]" />
                  <span className="text-white text-sm">25K+ Members</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe2 className="w-5 h-5 text-[#00B4AA]" />
                  <span className="text-white text-sm">65+ Countries</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={() => {
                    navigate('/contact-us');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="group bg-gradient-to-r from-[#00B4AA] to-[#008C86] text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg hover:shadow-[#00B4AA]/30 transition-all duration-300 hover:scale-105 flex items-center gap-2"
                >
                  <span>Join the Movement</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <button className="group bg-white/10 backdrop-blur-sm text-white px-6 py-3 rounded-full border border-white/30 hover:bg-white/20 transition-all duration-300 flex items-center gap-2">
                  <PlayCircle className="w-5 h-5" />
                  <span>Watch Our Impact</span>
                </button>
              </div>
            </div>

            {/* Right - Rotating Quotes */}
            <div className="relative">
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
                <div className="relative h-64">
                  {quotes.map((quote, index) => (
                    <div
                      key={index}
                      className={`absolute inset-0 transition-all duration-700 ${
                        activeQuote === index
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 translate-y-8'
                      }`}
                    >
                      <p className="text-2xl text-white font-medium leading-relaxed">
                        "{quote.text}"
                      </p>
                      <div className="text-[#00B4AA] mt-6 text-sm">
                        — {quote.author}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2 justify-center mt-6">
                  {quotes.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveQuote(index)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        activeQuote === index
                          ? 'w-10 bg-gradient-to-r from-[#00B4AA] to-[#4FD1C5]'
                          : 'w-2 bg-white/30 hover:bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Why Us Section */}
        <div className="pb-20 lg:pb-32">
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 lg:p-16 border border-white/10">
            
            <div className="text-center mb-12">
              <div className="inline-block mb-4">
                <div className="bg-white/10 backdrop-blur-sm px-4 py-1 rounded-full border border-[#00B4AA]/30">
                  <p className="text-sm text-[#00B4AA] font-semibold tracking-wide">WHY CHOOSE US</p>
                </div>
              </div>
              
              <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">
                Why{' '}
                <span className="bg-gradient-to-r from-[#00B4AA] to-[#4FD1C5] bg-clip-text text-transparent">
                  Worldzenithlife
                </span>
              </h2>
              
              <p className="text-gray-300 max-w-2xl mx-auto">
                We focus on impact, innovation, and building lasting relationships for a sustainable future.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="group bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:border-[#00B4AA]/30 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#00B4AA] transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Bottom CTA */}
            <div className="text-center mt-10">
              <p className="text-gray-400 text-sm">
                Ready to make an impact?{' '}
                <button 
                  onClick={() => navigate('/contact-us')} 
                  className="text-[#00B4AA] hover:underline font-medium"
                >
                  Get in touch with our team
                </button>
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutUsSection;