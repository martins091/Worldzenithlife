import { ArrowRight, Globe, Users, Heart, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const JoinUs = () => {
  const navigate = useNavigate();

  return (
    <div className='py-10 lg:py-20 bg-gradient-to-br from-[#0A0F1A] via-[#0F2027] to-[#1A2A35] mx-auto relative overflow-hidden'>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-64 h-64 bg-[#00B4AA] rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#2C5364] rounded-full blur-3xl animate-pulse delay-300"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#00B4AA]/30 rounded-full blur-3xl animate-pulse delay-700"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-[10%] w-1 h-1 bg-[#00B4AA] rounded-full animate-ping"></div>
        <div className="absolute top-40 right-[15%] w-1.5 h-1.5 bg-[#4FD1C5]/60 rounded-full animate-ping delay-500"></div>
        <div className="absolute bottom-32 left-[20%] w-1 h-1 bg-[#00B4AA]/40 rounded-full animate-ping delay-1000"></div>
        <div className="absolute top-60 right-[25%] w-2 h-2 bg-[#2C5364] rounded-full animate-ping delay-700"></div>
      </div>

      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2300B4AA' fill-opacity='0.5'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main CTA Card */}
        <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm lg:p-8 border border-white/10 shadow-2xl rounded-2xl lg:rounded-3xl p-8 md:p-12 text-center">
          
          {/* Icon Badge */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-[#00B4AA]/20 to-[#2C5364]/20 mb-6">
            <Globe className="w-8 h-8 text-[#00B4AA]" />
          </div>
          
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 lg:mb-6">
            Ready to{' '}
            <span className="bg-gradient-to-r from-[#00B4AA] to-[#4FD1C5] bg-clip-text text-transparent">
              Make an Impact
            </span>
            ?
          </h3>

          <p className="text-base md:text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Join Worldzenithlife in creating sustainable change across the globe. Whether you're looking to partner, collaborate, or contribute — let's build a better tomorrow together.
          </p>

          {/* Stats Row */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#00B4AA]" />
              <span className="text-gray-300 text-sm">25,000+ Members</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-[#00B4AA]" />
              <span className="text-gray-300 text-sm">65+ Countries</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#00B4AA]" />
              <span className="text-gray-300 text-sm">5M+ Lives Impacted</span>
            </div>
          </div>

          {/* Button Group */}
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => {
                navigate('/contact-us');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group bg-gradient-to-r from-[#00B4AA] to-[#008C86] text-white px-8 py-4 rounded-full font-semibold hover:shadow-2xl hover:shadow-[#00B4AA]/30 transition-all duration-300 hover:scale-105 inline-flex items-center gap-2"
            >
              <span>Partner With Us</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button
              onClick={() => {
                navigate('/youth-hub');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group bg-transparent border border-white/30 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 hover:border-white/50 transition-all duration-300 inline-flex items-center gap-2"
            >
              <span>Explore Initiatives</span>
            </button>
          </div>

          {/* Trust Message */}
          <p className="text-gray-500 text-xs mt-6">
            Join a global community of changemakers • No commitment required
          </p>
        </div>

      </div>
    </div>
  );
};

export default JoinUs;