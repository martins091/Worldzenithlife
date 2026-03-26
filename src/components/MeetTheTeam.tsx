import { ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MeetTheTeam = () => {
  const navigate = useNavigate();

  const teamMembers = [
    {
      id: 1,
      name: "O. Ezugorie",
      role: "Founder & CEO",
    },
    {
      id: 2,
      name: "E. Ofodile",
      role: "Head of Supply & Sourcing",
    },
    {
      id: 3,
      name: "C. Grace",
      role: "Operations & Logistics Lead",
    },
  ];

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <div className='py-16 lg:py-24 bg-gradient-to-br from-[#009B4C] to-[#0A3B2E] relative overflow-hidden'>
      
      {/* Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4z'/%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Team
          </h2>
          <p className="text-white/80 max-w-xl mx-auto">
            A focused team dedicated to sourcing, supply, and reliable agricultural trade.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="group bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 text-center hover:scale-105 hover:bg-white/20 transition-all"
            >
              {/* Initials Avatar */}
              <div className="w-20 h-20 mx-auto flex items-center justify-center rounded-full bg-white/30">
                <span className="text-xl font-bold text-white">
                  {getInitials(member.name)}
                </span>
              </div>

              {/* Info */}
              <h3 className="mt-4 text-lg font-semibold text-white">
                {member.name}
              </h3>
              <p className="text-white/70 text-sm">
                {member.role}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-3">
              Want to Work With Us?
            </h3>
            <p className="text-white/80 mb-6">
              Contact us for supply partnerships, sourcing, or business inquiries.
            </p>
            <button
              onClick={() => {
                navigate('/contact-us');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-white text-[#009B4C] px-8 py-3 rounded-full font-semibold hover:bg-[#F2F0EA] transition-all inline-flex items-center gap-2"
            >
              <span>Contact Our Team</span>
              <ExternalLink className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default MeetTheTeam;