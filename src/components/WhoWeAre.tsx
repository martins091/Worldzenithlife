import { useState } from 'react';
import { Target, Heart, Lightbulb, Users, Globe, TrendingUp, Award, Sparkles, ArrowRight, Shield, Zap } from 'lucide-react';

const WhoWeAreSection = () => {
  const [activeTab, setActiveTab] = useState('mission');

  const stats = [
    { value: "2026", label: "Founded" },
    { value: "65+", label: "Countries" },
    { value: "25K+", label: "Members" },
    { value: "5M+", label: "Lives Impacted" }
  ];

  const values = [
    {
      icon: Heart,
      title: "Passion for Impact",
      description: "We're driven by genuine care for people and the planet, not just profit.",
      color: "from-rose-500 to-pink-500"
    },
    {
      icon: Lightbulb,
      title: "Innovation First",
      description: "We constantly seek creative solutions to today's most pressing challenges.",
      color: "from-amber-500 to-orange-500"
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Together we're stronger. Collaboration is at the heart of everything we do.",
      color: "from-[#00B4AA] to-[#008C86]"
    },
    {
      icon: Globe,
      title: "Global Perspective",
      description: "Local action, global impact. We think beyond borders to create lasting change.",
      color: "from-blue-500 to-cyan-400"
    }
  ];

  const achievements = [
    {
      icon: Shield,
      metric: "5+",
      label: "SDGs Addressed",
      description: "Contributing to global sustainability goals"
    },
    {
      icon: Users,
      metric: "85+",
      label: "Active Projects",
      description: "Community-led initiatives worldwide"
    },
    {
      icon: TrendingUp,
      metric: "94%",
      label: "Success Rate",
      description: "Of projects achieving their goals"
    },
    {
      icon: Award,
      metric: "15+",
      label: "Global Awards",
      description: "Recognition for innovation and impact"
    }
  ];

  const tabs = [
    { id: 'mission', label: 'Our Mission', icon: Target },
    { id: 'vision', label: 'Our Vision', icon: Lightbulb },
    { id: 'story', label: 'Our Story', icon: Heart }
  ];

  const tabContent = {
    mission: {
      title: "Empowering Changemakers Worldwide",
      content: "Our mission is to create a global platform where passionate individuals and organizations can connect, collaborate, and create sustainable solutions to the world's most pressing challenges. We believe that by bringing together diverse perspectives, innovative technologies, and dedicated communities, we can accelerate the transition to a more sustainable and equitable future for all.",
      highlights: [
        "Connect changemakers across 65+ countries",
        "Provide tools and resources for global impact",
        "Foster innovation through collaboration",
        "Scale sustainable solutions worldwide"
      ]
    },
    vision: {
      title: "A World Where Everyone Can Make a Difference",
      content: "We envision a future where sustainability is not just an aspiration but a way of life. A world where every individual has the resources, knowledge, and community support to contribute meaningfully to positive change. Through technology, education, and collaboration, we're building the foundation for generations to come.",
      highlights: [
        "100% renewable energy adoption globally",
        "Zero-waste circular economies",
        "Universal access to sustainable solutions",
        "Thriving ecosystems and communities"
      ]
    },
    story: {
      title: "From Idea to Global Movement",
      content: "What started as a small gathering of passionate changemakers has grown into a worldwide movement. Frustrated by the gap between good intentions and meaningful action, our founders created a platform that removes barriers and empowers people to turn their passion into impact. Today, we're proud to support thousands of changemakers across 65+ countries.",
      highlights: [
        "Started with visionary founders committed to change",
        "First project: local community empowerment initiative",
        "Reached 10,000 members in our first year",
        "Now connecting 25,000+ changemakers globally"
      ]
    }
  };

  const activeContent = tabContent[activeTab];

  return (
    <div className='py-16 lg:py-24 bg-gradient-to-br from-[#0A0F1A] via-[#0F2027] to-[#1A2A35] relative overflow-hidden'>
      
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2300B4AA' fill-opacity='0.5'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      {/* Decorative Blurs */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#00B4AA] rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#2C5364] rounded-full blur-3xl animate-pulse delay-300"></div>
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
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-[#00B4AA]/30 text-white text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4 text-[#00B4AA]" />
            <span>Discover Our Purpose</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Who{' '}
            <span className="bg-gradient-to-r from-[#00B4AA] to-[#4FD1C5] bg-clip-text text-transparent">
              We Are
            </span>
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            We're more than an organization—we're a movement of passionate individuals 
            committed to creating a sustainable future for all.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="group bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 text-center transition-all duration-300 hover:bg-white/10 hover:border-[#00B4AA]/30 hover:-translate-y-1"
            >
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-2 group-hover:scale-105 transition-transform">
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Mission/Vision/Story Tabs */}
        <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-6 lg:p-10 border border-white/10 mb-16">
          
          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300
                    ${activeTab === tab.id 
                      ? 'bg-gradient-to-r from-[#00B4AA] to-[#008C86] text-white shadow-lg scale-105' 
                      : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            
            {/* Left: Content */}
            <div className="space-y-6">
              <h3 className="text-3xl lg:text-4xl font-bold text-white">
                {activeContent.title}
              </h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                {activeContent.content}
              </p>
              <div className="space-y-3 pt-4">
                {activeContent.highlights.map((highlight, index) => (
                  <div 
                    key={index}
                    className="flex items-start gap-3 text-gray-300"
                  >
                    <div className="bg-[#00B4AA]/20 rounded-full p-1 mt-1">
                      <ArrowRight className="w-4 h-4 text-[#00B4AA]" />
                    </div>
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Visual */}
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="aspect-square bg-gradient-to-br from-[#00B4AA]/20 to-[#2C5364]/20 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-gradient-to-br from-[#00B4AA]/30 to-[#2C5364]/30 rounded-full flex items-center justify-center mx-auto mb-4">
                      {activeTab === 'mission' && <Target className="w-12 h-12 text-[#00B4AA]" />}
                      {activeTab === 'vision' && <Lightbulb className="w-12 h-12 text-[#00B4AA]" />}
                      {activeTab === 'story' && <Heart className="w-12 h-12 text-[#00B4AA]" />}
                    </div>
                    <div className="text-gray-400 text-sm">
                      {activeTab === 'mission' && 'Focused on Impact'}
                      {activeTab === 'vision' && 'Driven by Innovation'}
                      {activeTab === 'story' && 'Built with Passion'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <div className="inline-block mb-4">
              <div className="bg-white/10 backdrop-blur-sm px-4 py-1 rounded-full border border-[#00B4AA]/30">
                <p className="text-sm text-[#00B4AA] font-semibold tracking-wide">OUR VALUES</p>
              </div>
            </div>
            <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Our Core Values
            </h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              The principles that guide every decision we make and action we take.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div 
                  key={index}
                  className="group bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 text-center transition-all duration-300 hover:bg-white/10 hover:border-[#00B4AA]/30 hover:-translate-y-1"
                >
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${value.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-3 group-hover:text-[#00B4AA] transition-colors">
                    {value.title}
                  </h4>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 lg:p-12 border border-white/10">
          <div className="text-center mb-10">
            <div className="inline-block mb-4">
              <div className="bg-white/10 backdrop-blur-sm px-4 py-1 rounded-full border border-[#00B4AA]/30">
                <p className="text-sm text-[#00B4AA] font-semibold tracking-wide">OUR IMPACT</p>
              </div>
            </div>
            <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Our Impact in Numbers
            </h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Real metrics that showcase the tangible difference we're making together.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <div 
                  key={index}
                  className="group bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 text-center transition-all duration-300 hover:bg-white/20 hover:border-[#00B4AA]/30 hover:-translate-y-1"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00B4AA]/20 to-[#2C5364]/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-[#00B4AA]" strokeWidth={1.5} />
                  </div>
                  <div className="text-3xl font-bold text-white group-hover:text-[#00B4AA] mb-2 transition-colors">
                    {achievement.metric}
                  </div>
                  <div className="font-semibold text-gray-300 group-hover:text-white mb-2 transition-colors">
                    {achievement.label}
                  </div>
                  <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                    {achievement.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <button 
            onClick={() => window.location.href = '/contact-us'}
            className="group bg-gradient-to-r from-[#00B4AA] to-[#008C86] text-white px-8 py-4 rounded-full font-semibold hover:shadow-2xl hover:shadow-[#00B4AA]/30 transition-all duration-300 hover:scale-105 inline-flex items-center gap-2"
          >
            <span>Join Our Movement</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default WhoWeAreSection;