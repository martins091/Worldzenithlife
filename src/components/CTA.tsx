import { useState } from 'react';
import { ArrowRight, Sparkles, Users, Target, CheckCircle, Star, Globe, Heart, Handshake } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CTASectionDemo = () => {
  const [selectedPlan, setSelectedPlan] = useState('volunteer');
  const navigate = useNavigate();

  const benefits = [
    "Make a real, measurable global impact",
    "Connect with our worldwide community",
    "Access exclusive resources and training",
    "Track your contribution and progress",
    "Receive recognition and certificates",
    "Join exclusive events & webinars"
  ];

  const actionPlans = [
    {
      id: 'volunteer',
      title: "Volunteer",
      description: "Contribute your time and skills",
      icon: Users,
      popular: false,
      color: "from-blue-500 to-cyan-400"
    },
    {
      id: 'donate',
      title: "Support Us",
      description: "Make a financial contribution",
      icon: Heart,
      popular: true,
      color: "from-[#00B4AA] to-[#4FD1C5]"
    },
    {
      id: 'partner',
      title: "Partner",
      description: "Collaborate for bigger impact",
      icon: Handshake,
      popular: false,
      color: "from-purple-500 to-pink-400"
    }
  ];

  const stats = [
    { value: "25K+", label: "Active Members" },
    { value: "65+", label: "Countries" },
    { value: "5M+", label: "Lives Impacted" }
  ];

  const handleJoinNow = () => {
    navigate('/contact-us');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-gradient-to-br from-[#0A0F1A] via-[#0F2027] to-[#1A2A35] relative overflow-hidden">
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-64 h-64 bg-[#00B4AA] rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#2C5364] rounded-full blur-3xl animate-pulse delay-300"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#00B4AA]/30 rounded-full blur-3xl animate-pulse delay-700"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-[15%] w-1.5 h-1.5 bg-[#00B4AA] rounded-full animate-ping"></div>
        <div className="absolute top-40 right-[10%] w-2 h-2 bg-[#4FD1C5]/60 rounded-full animate-ping delay-500"></div>
        <div className="absolute bottom-32 left-[25%] w-1.5 h-1.5 bg-[#00B4AA]/40 rounded-full animate-ping delay-1000"></div>
        <div className="absolute top-60 right-[20%] w-1 h-1 bg-[#2C5364] rounded-full animate-ping delay-700"></div>
        <div className="absolute bottom-20 right-[30%] w-2 h-2 bg-[#00B4AA]/50 rounded-full animate-ping delay-1200"></div>
      </div>

      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2300B4AA' fill-opacity='0.5'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Stats Section */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 mb-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-1 group-hover:scale-105 transition-transform">
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Main CTA Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-[#00B4AA]/30 text-sm font-medium mb-6">
            <Star className="w-4 h-4 text-[#00B4AA] fill-[#00B4AA]" />
            <span className="text-gray-200">Join Our Growing Movement</span>
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Be Part of{' '}
            <span className="bg-gradient-to-r from-[#00B4AA] to-[#4FD1C5] bg-clip-text text-transparent">
              Something Bigger
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Your actions today create the change tomorrow. Choose how you want to make an impact 
            and join thousands of changemakers around the world.
          </p>
        </div>

        {/* Action Cards */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            {actionPlans.map((plan) => {
              const Icon = plan.icon;
              const isSelected = selectedPlan === plan.id;
              return (
                <button
                  key={plan.id}
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`
                    relative p-6 rounded-2xl border-2 transition-all duration-300 text-left
                    ${isSelected 
                      ? 'bg-gradient-to-br from-white/15 to-white/5 border-[#00B4AA] scale-105 shadow-2xl shadow-[#00B4AA]/20' 
                      : 'bg-white/5 text-white border-white/10 hover:bg-white/10 hover:scale-102'
                    }
                  `}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 right-4 bg-gradient-to-r from-[#00B4AA] to-[#4FD1C5] text-[#0A0F1A] px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                      Most Popular
                    </div>
                  )}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 bg-gradient-to-r ${plan.color} bg-opacity-20`}>
                    <Icon className={`w-6 h-6 ${isSelected ? 'text-white' : 'text-[#00B4AA]'}`} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{plan.title}</h3>
                  <p className={`text-sm ${isSelected ? 'text-gray-300' : 'text-gray-400'}`}>
                    {plan.description}
                  </p>
                  {isSelected && (
                    <div className="absolute top-4 right-4">
                      <CheckCircle className="w-6 h-6 text-[#00B4AA]" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Join Button */}
          <div className="text-center">
            <button
              onClick={handleJoinNow}
              className="inline-flex items-center gap-3 bg-gradient-to-r from-[#00B4AA] to-[#008C86] text-white px-12 py-5 rounded-full text-lg font-bold hover:shadow-2xl hover:shadow-[#00B4AA]/30 transition-all duration-300 hover:scale-105 group"
            >
              <span>Join Now as {actionPlans.find(p => p.id === selectedPlan)?.title}</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </button>
            <p className="text-gray-400 text-sm mt-4">
              Join our global community • Free to start • Make an impact today
            </p>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold text-white text-center mb-6">
              What You'll Get
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3 group">
                  <CheckCircle className="w-5 h-5 text-[#00B4AA] flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                  <span className="text-gray-300 group-hover:text-white transition-colors">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Trust Badge */}
        <div className="text-center mt-8">
          <div className="inline-flex items-center gap-2 text-gray-500 text-xs">
            <Globe className="w-3 h-3" />
            <span>Trusted by changemakers worldwide</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASectionDemo;