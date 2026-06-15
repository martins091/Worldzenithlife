import { TrendingUp, Users, Globe, Shield, Award, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

const counters = [
  { icon: Globe, label: 'Countries Reached', target: 45, suffix: '+' },
  { icon: Users, label: 'Communities Impacted', target: 250, suffix: '+' },
  { icon: TrendingUp, label: 'Sustainable Projects', target: 85, suffix: '+' },
  { icon: Shield, label: 'Global Partnerships', target: 120, suffix: '+' },
  { icon: Award, label: 'Recognition & Awards', target: 15, suffix: '+' },
  { icon: Sparkles, label: 'Innovation Initiatives', target: 30, suffix: '+' },
];

export default function Impact() {
  const [counts, setCounts] = useState(counters.map(() => 0));
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          counters.forEach((counter, index) => {
            const duration = 2000;
            const steps = 60;
            const increment = counter.target / steps;
            let current = 0;

            const timer = setInterval(() => {
              current += increment;
              if (current >= counter.target) {
                setCounts((prev) => {
                  const newCounts = [...prev];
                  newCounts[index] = counter.target;
                  return newCounts;
                });
                clearInterval(timer);
              } else {
                setCounts((prev) => {
                  const newCounts = [...prev];
                  newCounts[index] = Math.floor(current);
                  return newCounts;
                });
              }
            }, duration / steps);
          });
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('impact-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section id="impact-section" className="py-20 bg-gradient-to-br from-[#0A0F1A] via-[#0F2027] to-[#1A2A35] relative overflow-hidden">
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-64 h-64 bg-[#00B4AA] rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#2C5364] rounded-full blur-3xl animate-pulse delay-300"></div>
        <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-[#00B4AA]/40 rounded-full blur-2xl"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-[10%] w-1 h-1 bg-[#00B4AA] rounded-full animate-ping"></div>
        <div className="absolute top-40 right-[15%] w-2 h-2 bg-[#00B4AA]/60 rounded-full animate-ping delay-500"></div>
        <div className="absolute bottom-32 left-[20%] w-1.5 h-1.5 bg-[#2C5364] rounded-full animate-ping delay-700"></div>
        <div className="absolute top-60 right-[25%] w-1 h-1 bg-[#00B4AA]/40 rounded-full animate-ping delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="bg-white/10 backdrop-blur-sm px-4 py-1 rounded-full border border-[#00B4AA]/30">
              <p className="text-sm text-[#00B4AA] font-semibold tracking-wide">OUR IMPACT</p>
            </div>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Making a{' '}
            <span className="bg-gradient-to-r from-[#00B4AA] to-[#4FD1C5] bg-clip-text text-transparent">
              Global Difference
            </span>
          </h2>

          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Worldzenithlife is driving measurable change across the globe through sustainable 
            initiatives, strategic partnerships, and community-first solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {counters.map((counter, index) => {
            const Icon = counter.icon;
            return (
              <div
                key={index}
                className="group bg-white/5 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:border-[#00B4AA]/50"
              >
                <div className="bg-gradient-to-br from-[#00B4AA]/20 to-[#2C5364]/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-8 h-8 text-[#00B4AA]" strokeWidth={1.5} />
                </div>

                <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-2">
                  {counts[index].toLocaleString()}{counter.suffix}
                </div>

                <div className="text-gray-400 font-medium text-sm">
                  {counter.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Quote/Testimonial */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 max-w-2xl mx-auto">
            <p className="text-gray-300 italic text-sm lg:text-base">
              "Together, we're building a sustainable future — one community, one project, one impact at a time."
            </p>
            <p className="text-[#00B4AA] text-sm font-semibold mt-3">
              — Worldzenithlife Global Team
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}