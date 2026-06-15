import { ExternalLink, Mail, Linkedin, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MeetTheTeam = () => {
  const navigate = useNavigate();

  const teamMembers = [
    {
      id: 1,
      name: "Dr. Sarah Okonkwo",
      role: "Founder & Global CEO",
      bio: "Visionary leader driving sustainable global initiatives",
      location: "Global"
    },
    {
      id: 2,
      name: "Michael O. Ezugorie",
      role: "Head of Global Strategy",
      bio: "Strategic partnerships & international development",
      location: "Africa"
    },
    {
      id: 3,
      name: "Dr. Elena Vasquez",
      role: "Director of Sustainability",
      bio: "Climate action & sustainable development expert",
      location: "Europe"
    },
    {
      id: 4,
      name: "David Kim",
      role: "Innovation & Technology Lead",
      bio: "Driving tech solutions for global impact",
      location: "Asia"
    },
    {
      id: 5,
      name: "Amara O. Ofodile",
      role: "Community Partnerships Director",
      bio: "Building local to global connections",
      location: "Africa"
    },
    {
      id: 6,
      name: "James Wilson",
      role: "Operations & Impact Lead",
      bio: "Ensuring measurable global outcomes",
      location: "North America"
    },
  ];

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <div className='py-16 lg:py-24 bg-gradient-to-br from-[#0A0F1A] via-[#0F2027] to-[#1A2A35] relative overflow-hidden'>
      
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%2300B4AA' fill-opacity='0.5'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4z'/%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      {/* Floating Glow Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#00B4AA] rounded-full blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#2C5364] rounded-full blur-3xl opacity-10 animate-pulse delay-300"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <div className="bg-white/10 backdrop-blur-sm px-4 py-1 rounded-full border border-[#00B4AA]/30">
              <p className="text-sm text-[#00B4AA] font-semibold tracking-wide">OUR LEADERSHIP</p>
            </div>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Meet the{' '}
            <span className="bg-gradient-to-r from-[#00B4AA] to-[#4FD1C5] bg-clip-text text-transparent">
              Global Team
            </span>
          </h2>
          
          <p className="text-gray-300 max-w-2xl mx-auto">
            A diverse team of passionate leaders driving sustainable change and 
            creating lasting impact across the globe.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-[#00B4AA]/30 transition-all duration-300 hover:scale-105"
            >
              {/* Initials Avatar */}
              <div className="w-20 h-20 mx-auto flex items-center justify-center rounded-full bg-gradient-to-br from-[#00B4AA]/30 to-[#2C5364]/30 group-hover:scale-110 transition-transform duration-300">
                <span className="text-xl font-bold text-white">
                  {getInitials(member.name)}
                </span>
              </div>

              {/* Info */}
              <h3 className="mt-4 text-lg font-semibold text-white text-center">
                {member.name}
              </h3>
              <p className="text-[#00B4AA] text-sm text-center font-medium">
                {member.role}
              </p>
              <p className="text-gray-400 text-xs text-center mt-2">
                {member.bio}
              </p>
              
              {/* Location Badge */}
              <div className="mt-3 flex items-center justify-center gap-1">
                <Globe className="w-3 h-3 text-gray-500" />
                <span className="text-gray-500 text-xs">{member.location}</span>
              </div>

              {/* Social Links */}
              <div className="mt-4 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button className="p-1.5 rounded-full bg-white/10 hover:bg-[#00B4AA]/20 transition-colors">
                  <Linkedin className="w-3 h-3 text-gray-300" />
                </button>
                <button className="p-1.5 rounded-full bg-white/10 hover:bg-[#00B4AA]/20 transition-colors">
                  <Mail className="w-3 h-3 text-gray-300" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-3">
              Join Our Global Mission
            </h3>
            <p className="text-gray-300 mb-6">
              Interested in partnerships, collaborations, or joining our team? 
              Let's connect and create impact together.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button
                onClick={() => {
                  navigate('/contact-us');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-gradient-to-r from-[#00B4AA] to-[#008C86] text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg hover:shadow-[#00B4AA]/30 transition-all duration-300 hover:scale-105 inline-flex items-center gap-2"
              >
                <span>Get in Touch</span>
                <ExternalLink className="w-5 h-5" />
              </button>
              
              <button
                onClick={() => {
                  navigate('/youth-hub');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-transparent border border-white/30 text-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-all duration-300 inline-flex items-center gap-2"
              >
                <span>Explore Youth Hub</span>
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default MeetTheTeam;