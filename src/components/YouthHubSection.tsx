import { Globe, Users, Handshake, Heart, Target, Lightbulb, ArrowRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const services = [
  {
    icon: Globe,
    title: 'Global Impact Programs',
    description: 'Driving sustainable development initiatives across 65+ countries worldwide.',
    color: 'from-blue-500 to-cyan-400',
  },
  {
    icon: Users,
    title: 'Community Empowerment',
    description: 'Building resilient communities through education, resources, and local partnerships.',
    color: 'from-[#00B4AA] to-[#008C86]',
  },
  {
    icon: Handshake,
    title: 'Strategic Partnerships',
    description: 'Collaborating with organizations to maximize impact and create lasting change.',
    color: 'from-purple-500 to-indigo-500',
  },
  {
    icon: Heart,
    title: 'Social Innovation',
    description: 'Developing creative solutions to address global challenges and improve lives.',
    color: 'from-rose-500 to-pink-500',
  },
  {
    icon: Target,
    title: 'SDG Alignment',
    description: 'Focusing efforts on key Sustainable Development Goals for measurable progress.',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: Lightbulb,
    title: 'Youth Leadership',
    description: 'Empowering the next generation of changemakers through mentorship and programs.',
    color: 'from-amber-500 to-orange-500',
  },
];

export default function ServicesSection() {
  const navigate = useNavigate();

  return (
    <section className="py-24 bg-gradient-to-br from-[#0A0F1A] via-[#0F2027] to-[#1A2A35] relative overflow-hidden">
      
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
              <p className="text-sm text-[#00B4AA] font-semibold tracking-wide">WHAT WE DO</p>
            </div>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Our{' '}
            <span className="bg-gradient-to-r from-[#00B4AA] to-[#4FD1C5] bg-clip-text text-transparent">
              Global Services
            </span>
          </h2>
          
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Worldzenithlife delivers innovative solutions and sustainable programs that create 
            lasting impact for communities around the world.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
            <Globe className="w-4 h-4 text-[#00B4AA]" />
            <span className="text-gray-300 text-sm">65+ Countries</span>
          </div>
          <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
            <Users className="w-4 h-4 text-[#00B4AA]" />
            <span className="text-gray-300 text-sm">25K+ Members</span>
          </div>
          <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
            <Sparkles className="w-4 h-4 text-[#00B4AA]" />
            <span className="text-gray-300 text-sm">85+ Active Projects</span>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-[#00B4AA]/50 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#00B4AA] transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="inline-flex flex-col items-center gap-4">
            <button
              onClick={() => {
                navigate('/contact-us');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group inline-flex items-center gap-2 bg-gradient-to-r from-[#00B4AA] to-[#008C86] text-white px-8 py-3 rounded-full font-semibold hover:shadow-2xl hover:shadow-[#00B4AA]/30 transition-all duration-300 hover:scale-105"
            >
              <span>Partner With Us</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="text-gray-500 text-sm">
              Join us in creating sustainable change across the globe
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}