import { ArrowRight, Sparkles, Globe, Shield, Users, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const taglines = [
  'Empowering Global Change. Sustaining Tomorrow.',
  'Worldzenithlife — Where Vision Meets Impact',
  'Building a Sustainable Future Together',
  'Global Solutions for Local Communities',
  'Innovation That Transforms Lives Worldwide'
];

export default function Hero() {
  const navigate = useNavigate();
  const randomTagline = taglines[Math.floor(Math.random() * taglines.length)];

  return (
    <section className="relative pt-20 min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#0A0F1A] via-[#0F2027] to-[#1A2A35]">
      {/* Animated Background Elements - Glowing accents */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#00B4AA] rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#2C5364] rounded-full blur-3xl animate-pulse delay-300"></div>
        <div className="absolute top-1/3 left-1/2 w-64 h-64 bg-[#00B4AA]/30 rounded-full blur-3xl"></div>
      </div>

      {/* Floating Geometric Shapes */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 border-2 border-[#00B4AA]/20 rounded-full animate-pulse"></div>
      <div className="absolute bottom-1/3 left-1/4 w-48 h-48 border-2 border-[#00B4AA]/15 rounded-full animate-pulse delay-75"></div>
      <div className="absolute top-2/3 right-1/3 w-32 h-32 border border-[#00B4AA]/20 rounded-lg rotate-45 animate-spin-slow"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in-up">
            {/* Tagline Pill */}
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-[#00B4AA]/40 shadow-sm">
              <Sparkles className="w-4 h-4 text-[#00B4AA]" />
              <span className="text-sm font-medium text-gray-200">{randomTagline}</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
              Worldzenithlife.{' '}
              <span className="bg-gradient-to-r from-[#00B4AA] to-[#4FD1C5] bg-clip-text text-transparent">
                Global vision,
              </span>{' '}
              lasting impact.
            </h1>

            {/* Description */}
            <p className="text-lg text-gray-300 leading-relaxed max-w-2xl">
              Worldzenithlife is committed to driving sustainable development, empowering communities,
              and creating innovative solutions for a better tomorrow — from local roots to global reach.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => {
                  navigate('/contact-us');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group bg-gradient-to-r from-[#00B4AA] to-[#008C86] text-white px-8 py-4 rounded-full text-base font-medium hover:shadow-xl hover:shadow-[#00B4AA]/40 transition-all duration-300 hover:scale-105 flex items-center space-x-2"
              >
                <span>Join the Movement</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => {
                  navigate('/projects');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-transparent text-white px-8 py-4 rounded-full text-base font-medium border-2 border-white/50 hover:bg-white/10 hover:border-white transition-all duration-300"
              >
                Explore Our Work
              </button>
            </div>

            {/* Stats / Feature Row */}
            <div className="flex flex-wrap items-center gap-6 pt-8 border-t border-white/10">
              <div className="flex items-center space-x-2">
                <Globe className="w-5 h-5 text-[#00B4AA]" />
                <span className="text-sm font-medium text-gray-300">Global Reach</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-[#00B4AA]" />
                <span className="text-sm font-medium text-gray-300">Community First</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-[#00B4AA]" />
                <span className="text-sm font-medium text-gray-300">Sustainable Impact</span>
              </div>
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-[#00B4AA]" />
                <span className="text-sm font-medium text-gray-300">Innovation Driven</span>
              </div>
            </div>
          </div>

          {/* Right Side - Hero Graphic */}
          <div className="relative animate-fade-in-up delay-150">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Glow behind */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#00B4AA] to-[#2C5364] rounded-full opacity-30 blur-2xl animate-pulse"></div>

              {/* Main circular card - now dark themed */}
              <div className="relative w-full h-full rounded-full bg-gradient-to-br from-[#1A2A35] via-[#0F2027] to-[#0A0F1A] p-8 backdrop-blur-sm border-2 border-[#00B4AA]/30 shadow-2xl">
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="w-32 h-32 mx-auto bg-gradient-to-br from-[#0F2027] to-[#1A2A35] rounded-full flex items-center justify-center shadow-lg border border-[#00B4AA]/30">
                      <Globe className="w-16 h-16 text-[#00B4AA]" strokeWidth={1.5} />
                    </div>
                    <p className="text-white font-bold text-xl drop-shadow-md">Worldzenithlife</p>
                    <p className="text-[#00B4AA]/80 font-medium text-sm">Global Vision · Local Impact</p>
                  </div>
                </div>

                {/* Floating badge 1 */}
                <div className="absolute -top-4 -right-4 bg-[#0F2027] p-4 rounded-2xl shadow-xl border border-[#00B4AA]/30 backdrop-blur-sm">
                  <div className="text-2xl font-bold bg-gradient-to-r from-[#00B4AA] to-[#4FD1C5] bg-clip-text text-transparent">
                    2026
                  </div>
                  <div className="text-xs text-gray-400">Launch Year</div>
                </div>

                {/* Floating badge 2 */}
                <div className="absolute -bottom-4 -left-4 bg-[#0F2027] p-4 rounded-2xl shadow-xl border border-[#00B4AA]/30 backdrop-blur-sm">
                  <div className="text-2xl font-bold text-[#00B4AA]">SDG</div>
                  <div className="text-xs text-gray-400">Driven Action</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}