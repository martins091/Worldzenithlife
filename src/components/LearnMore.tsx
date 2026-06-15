import { useNavigate } from 'react-router-dom';
import { ArrowRight, Globe, Sparkles, Target } from 'lucide-react';
import image from '../public/images/plant-in-earth.jpg';

const LearnMore = () => {
  const navigate = useNavigate();

  return (
    <section className="h-[60vh] lg:h-[85vh] w-full bg-gradient-to-br from-[#0A0F1A] to-[#0F2027] py-6 px-3 lg:p-8">
      <div
        style={{ backgroundImage: `url(${image})` }}
        className="relative bg-cover bg-center h-full rounded-2xl lg:rounded-3xl flex flex-col justify-start items-start p-6 lg:p-12 overflow-hidden"
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1A]/90 via-[#0A0F1A]/50 to-transparent rounded-2xl lg:rounded-3xl"></div>
        
        {/* Secondary Overlay for depth */}
        <div className="absolute inset-0 bg-black/30 rounded-2xl lg:rounded-3xl"></div>

        {/* Content */}
        <div className="relative z-10 mt-auto mb-5 lg:mb-12 max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full border border-[#00B4AA]/30 mb-4">
            <Sparkles className="w-4 h-4 text-[#00B4AA]" />
            <span className="text-xs text-gray-200 font-medium">Global Impact Initiative</span>
          </div>

          <h1 className="text-white font-bold text-3xl lg:text-5xl xl:text-6xl leading-tight">
            Join the{' '}
            <span className="bg-gradient-to-r from-[#00B4AA] to-[#4FD1C5] bg-clip-text text-transparent">
              Global Changemakers Hub
            </span>
          </h1>
          
          <p className="max-w-3xl text-sm lg:text-base xl:text-lg text-gray-200 mt-4 leading-relaxed">
            Worldzenithlife drives practical sustainable solutions through innovation, global collaboration, 
            and community-led initiatives — restoring ecosystems, empowering communities, and creating 
            lasting impact for a better tomorrow.
          </p>

          {/* Stats Row */}
          <div className="flex flex-wrap gap-4 mt-6">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#00B4AA]" />
              <span className="text-gray-300 text-xs">65+ Countries</span>
            </div>
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-[#00B4AA]" />
              <span className="text-gray-300 text-xs">85+ Projects</span>
            </div>
          </div>

          {/* Button Group */}
          <div className="flex flex-wrap gap-4 mt-6 lg:mt-8">
            <button
              onClick={() => {
                navigate('/projects');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group bg-gradient-to-r from-[#00B4AA] to-[#008C86] text-white px-6 py-2.5 lg:px-8 lg:py-3 rounded-full text-sm lg:text-base font-semibold hover:shadow-2xl hover:shadow-[#00B4AA]/30 transition-all duration-300 hover:scale-105 inline-flex items-center gap-2"
            >
              <span>Explore Our Impact</span>
              <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button
              onClick={() => {
                navigate('/contact-us');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group bg-transparent border border-white/30 text-white px-6 py-2.5 lg:px-8 lg:py-3 rounded-full text-sm lg:text-base font-semibold hover:bg-white/10 hover:border-white/50 transition-all duration-300 inline-flex items-center gap-2"
            >
              <span>Partner With Us</span>
            </button>
          </div>

          {/* Trust Badge */}
          <div className="mt-6">
            <p className="text-gray-400 text-xs">
              Join 25,000+ changemakers worldwide
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearnMore;