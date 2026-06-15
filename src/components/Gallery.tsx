import { Globe, Users, Heart, Lightbulb, TrendingUp, Shield, Sparkles, Target } from 'lucide-react';

const highlights = [
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'Connecting communities across 65+ countries for sustainable development',
    stat: '65+ Countries',
  },
  {
    icon: Users,
    title: 'Community First',
    description: 'Empowering local communities through education and resources',
    stat: '25K+ Members',
  },
  {
    icon: Heart,
    title: 'Social Impact',
    description: 'Creating measurable change in lives and communities worldwide',
    stat: '5M+ Lives',
  },
  {
    icon: Lightbulb,
    title: 'Innovation Hub',
    description: 'Driving sustainable solutions through technology and innovation',
    stat: '85+ Projects',
  },
  {
    icon: Shield,
    title: 'Sustainable Future',
    description: 'Building long-term solutions for environmental and social challenges',
    stat: 'Net Zero Goal',
  },
  {
    icon: TrendingUp,
    title: 'Global Partnerships',
    description: 'Strategic collaborations for maximum impact and reach',
    stat: '120+ Partners',
  },
];

export default function Gallery() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      
      {/* Subtle Background Elements - White only */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-64 h-64 bg-gray-200 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-gray-200 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gray-200 rounded-full blur-3xl"></div>
      </div>

      {/* Subtle Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-[10%] w-1 h-1 bg-gray-300 rounded-full animate-ping"></div>
        <div className="absolute top-40 right-[15%] w-1.5 h-1.5 bg-gray-300 rounded-full animate-ping delay-500"></div>
        <div className="absolute bottom-32 left-[20%] w-1 h-1 bg-gray-300 rounded-full animate-ping delay-1000"></div>
        <div className="absolute top-60 right-[25%] w-2 h-2 bg-gray-300 rounded-full animate-ping delay-700"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="bg-gray-100 px-4 py-1 rounded-full">
              <p className="text-sm text-gray-500 font-semibold tracking-wide">OUR IMPACT AREAS</p>
            </div>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Making a{' '}
            <span className="text-gray-900">
              Global Difference
            </span>
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover how Worldzenithlife is creating lasting impact through sustainable 
            initiatives, global partnerships, and community-driven solutions.
          </p>
        </div>

        {/* Stats Overview Row */}
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full">
            <Sparkles className="w-4 h-4 text-gray-500" />
            <span className="text-gray-600 text-sm">85+ Active Projects</span>
          </div>
          <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full">
            <Target className="w-4 h-4 text-gray-500" />
            <span className="text-gray-600 text-sm">5+ SDGs Addressed</span>
          </div>
          <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full">
            <Globe className="w-4 h-4 text-gray-500" />
            <span className="text-gray-600 text-sm">Global Coverage</span>
          </div>
        </div>

        {/* Highlights Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;
            return (
              <div
                key={index}
                className="group relative bg-white border border-gray-200 rounded-2xl p-6 overflow-hidden hover:scale-105 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-lg"
              >
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gray-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-gray-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-gray-600" strokeWidth={1.5} />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {highlight.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {highlight.description}
                  </p>

                  {/* Stat Badge */}
                  <div className="inline-block bg-gray-100 px-3 py-1 rounded-full text-xs font-medium text-gray-600">
                    {highlight.stat}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-500 text-sm">
            Want to learn more about our initiatives?{' '}
            <button 
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                window.location.href = '/contact-us';
              }} 
              className="text-gray-700 hover:text-gray-900 hover:underline font-medium"
            >
              Contact our team
            </button>
          </p>
        </div>

      </div>
    </section>
  );
}