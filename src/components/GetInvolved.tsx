import { Globe, Handshake, Users, Heart, TrendingUp, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ways = [
  {
    icon: Globe,
    title: 'Join Global Initiatives',
    description: 'Participate in our worldwide sustainability programs and make a real difference in communities across the globe.',
    action: 'Get Involved',
    color: 'from-blue-500 to-cyan-400'
  },
  {
    icon: Handshake,
    title: 'Partner With Us',
    description: 'Collaborate with Worldzenithlife to create lasting impact through strategic partnerships and shared vision.',
    action: 'Become a Partner',
    color: 'from-[#00B4AA] to-[#4FD1C5]'
  },
  {
    icon: Users,
    title: 'Community Hub',
    description: 'Join our growing community of changemakers, share ideas, and contribute to sustainable solutions.',
    action: 'Join Community',
    color: 'from-purple-500 to-pink-400'
  },
];

export default function GetInvolved() {
  const navigate = useNavigate();

  return (
    <section className="py-20 bg-gradient-to-br from-[#0A0F1A] via-[#0F2027] to-[#1A2A35] relative overflow-hidden">
      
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
        <div className="absolute top-60 right-[25%] w-1 h-1 bg-[#2C5364] rounded-full animate-ping delay-700"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="bg-white/10 backdrop-blur-sm px-4 py-1 rounded-full border border-[#00B4AA]/30">
              <p className="text-sm text-[#00B4AA] font-semibold tracking-wide">GET INVOLVED</p>
            </div>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Work With{' '}
            <span className="bg-gradient-to-r from-[#00B4AA] to-[#4FD1C5] bg-clip-text text-transparent">
              Worldzenithlife
            </span>
          </h2>

          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Join us in creating sustainable change across the globe. Whether you're looking to partner, 
            contribute, or collaborate — there's a place for you in our mission.
          </p>
        </div>

        {/* Stats Row */}
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
            <Heart className="w-4 h-4 text-[#00B4AA]" />
            <span className="text-gray-300 text-sm">25,000+ Members</span>
          </div>
          <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
            <TrendingUp className="w-4 h-4 text-[#00B4AA]" />
            <span className="text-gray-300 text-sm">85+ Active Projects</span>
          </div>
          <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
            <Sparkles className="w-4 h-4 text-[#00B4AA]" />
            <span className="text-gray-300 text-sm">5M+ Lives Impacted</span>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {ways.map((way, index) => {
            const Icon = way.icon;

            return (
              <div
                key={index}
                className="group bg-white/5 backdrop-blur-sm rounded-2xl p-8 text-center border border-white/10 hover:bg-white/10 hover:border-[#00B4AA]/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`bg-gradient-to-br ${way.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">
                  {way.title}
                </h3>

                <p className="text-gray-300 leading-relaxed mb-6">
                  {way.description}
                </p>

                <button
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    navigate('/contact-us');
                  }}
                  className={`w-full bg-gradient-to-r ${way.color} text-white px-6 py-3 rounded-full font-medium hover:shadow-lg hover:shadow-[#00B4AA]/30 transition-all duration-300 hover:scale-105`}
                >
                  {way.action}
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-400 text-sm">
            Have questions? <button onClick={() => navigate('/contact-us')} className="text-[#00B4AA] hover:underline">Contact our team</button>
          </p>
        </div>

      </div>
    </section>
  );
}