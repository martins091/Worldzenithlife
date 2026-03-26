import { useState, useEffect } from 'react';
import { Sparkles, Zap, Users, Globe2, ArrowRight, PlayCircle } from 'lucide-react';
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
      text: "We connect reliable farmers with serious buyers, ensuring quality and consistency every time.",
      author: "Our Mission"
    },
    {
      text: "Agriculture is business. We make sourcing and supply simple, efficient, and profitable.",
      author: "Our Approach"
    },
    {
      text: "From farm to market, we build trusted partnerships that scale across regions.",
      author: "Our Vision"
    }
  ];

  return (
    <div className='relative bg-gradient-to-br from-[#009B4C] to-[#0A3B2E] overflow-hidden'>
      
      {/* Background */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute top-20 left-10 w-96 h-96 bg-white rounded-full blur-3xl"
          style={{ transform: `translateY(${scrollY * 0.1}px)` }}
        ></div>
        <div 
          className="absolute bottom-20 right-10 w-[32rem] h-[32rem] bg-white rounded-full blur-3xl"
          style={{ transform: `translateY(${-scrollY * 0.15}px)` }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Hero */}
        <div className="py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* Left */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/15 px-4 py-2 rounded-full">
                <Sparkles className="w-4 h-4 text-white" />
                <span className="text-white text-sm font-medium">Agronexx Nat</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                Building Reliable
                <span className="block text-white/70 mt-2">Agricultural Supply Chains</span>
              </h1>

              <div className="space-y-4 text-white/90 text-lg leading-relaxed">
                <p>
                  Agronexx Nat is focused on sourcing and supplying high-quality agricultural products
                  to businesses, retailers, and bulk buyers.
                </p>
                <p>
                  We work directly with trusted farmers and suppliers to ensure consistency,
                  competitive pricing, and reliable delivery across the supply chain.
                </p>
                <p className="font-medium text-white">
                  Our goal is simple: make agricultural trade easier, faster, and more profitable.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={() => {
                    navigate('/contact-us');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-white text-[#009B4C] px-6 py-3 rounded-full font-semibold hover:bg-white/90 transition-all flex items-center gap-2"
                >
                  <span>Work With Us</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <button className="bg-white/10 text-white px-6 py-3 rounded-full border border-white/30 flex items-center gap-2">
                  <PlayCircle className="w-5 h-5" />
                  <span>See How It Works</span>
                </button>
              </div>
            </div>

            {/* Right Quotes */}
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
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
                      <div className="text-white/70 mt-6 text-sm">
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
                      className={`h-1.5 rounded-full ${
                        activeQuote === index
                          ? 'w-10 bg-white'
                          : 'w-2 bg-white/40'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Why Us */}
        <div className="pb-20 lg:pb-32">
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 lg:p-16 border border-white/20">
            
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">
                Why Choose Agronexx Nat
              </h2>
              <p className="text-white/80 max-w-2xl mx-auto">
                We focus on reliability, quality, and strong business relationships.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">

              <div className="bg-white/10 p-6 rounded-2xl">
                <Users className="text-white mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">
                  Trusted Network
                </h3>
                <p className="text-white/80">
                  We work with verified farmers and suppliers to ensure consistent product quality.
                </p>
              </div>

              <div className="bg-white/10 p-6 rounded-2xl">
                <Zap className="text-white mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">
                  Fast & Efficient
                </h3>
                <p className="text-white/80">
                  Streamlined sourcing and delivery processes that save time and reduce costs.
                </p>
              </div>

              <div className="bg-white/10 p-6 rounded-2xl">
                <Globe2 className="text-white mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">
                  Scalable Supply
                </h3>
                <p className="text-white/80">
                  From small orders to bulk supply, we support growing business demands.
                </p>
              </div>

              <div className="bg-white/10 p-6 rounded-2xl">
                <Sparkles className="text-white mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">
                  Quality Focused
                </h3>
                <p className="text-white/80">
                  We prioritize product quality, proper handling, and customer satisfaction.
                </p>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutUsSection;