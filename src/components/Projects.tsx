import { MoveRight, Globe, Users, Lightbulb } from 'lucide-react';
import projectImageOne from '../public/images/project-image-one.jpg';
import projectImageTwo from '../public/images/globe.jpg';
import projectImageThree from '../public/images/plant-in-hand.jpg';

const projects = [
  {
    image: projectImageTwo,
    title: 'GLOBAL OUTREACH',
    icon: Globe,
    description: 'Building international partnerships to drive sustainable development and cross-cultural collaboration',
    tags: ['Partnerships', 'Global Impact']
  },
  {
    image: projectImageOne,
    title: 'COMMUNITY EMPOWERMENT',
    icon: Users,
    description: 'Empowering local communities through education, resources, and sustainable economic opportunities',
    tags: ['Education', 'Economic Growth']
  },
  {
    image: projectImageThree,
    title: 'INNOVATION HUBS',
    icon: Lightbulb,
    description: 'Creating spaces for innovation, technology, and sustainable solutions to address global challenges',
    tags: ['Technology', 'Sustainability']
  },
];

export default function ProjectSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="bg-gradient-to-r from-[#00B4AA]/10 to-[#2C5364]/10 px-4 py-1 rounded-full">
              <p className="text-sm text-[#00B4AA] font-semibold tracking-wide">WHAT WE DO</p>
            </div>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0F2027] mb-4">
            Our{' '}
            <span className="bg-gradient-to-r from-[#00B4AA] to-[#2C5364] bg-clip-text text-transparent">
              Global Initiatives
            </span>
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            At Worldzenithlife, we drive transformative change through strategic initiatives
            focused on sustainability, innovation, and community impact worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {projects.map((project, idx) => {
            const IconComponent = project.icon;
            return (
              <div 
                key={idx} 
                className="group relative overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Image Container */}
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  
                  {/* Icon Badge */}
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm p-2 rounded-xl shadow-lg">
                    <IconComponent className="w-6 h-6 text-[#00B4AA]" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.tags.map((tag, tagIdx) => (
                      <span 
                        key={tagIdx}
                        className="text-xs px-2 py-1 rounded-full bg-[#00B4AA]/10 text-[#00B4AA] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <h3 className="text-xl font-bold text-[#0F2027] mb-2">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="mt-4 group/link flex items-center space-x-2 cursor-pointer">
                    <span className="text-sm font-semibold text-[#00B4AA] group-hover/link:text-[#008C86] transition-colors">
                      Learn more
                    </span>
                    <MoveRight
                      className="w-4 h-4 text-[#00B4AA] transition-transform duration-300 ease-in-out group-hover/link:translate-x-1"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <button className="group inline-flex items-center space-x-2 bg-gradient-to-r from-[#00B4AA] to-[#2C5364] text-white px-8 py-3 rounded-full text-sm font-medium hover:shadow-lg hover:shadow-[#00B4AA]/30 transition-all duration-300 hover:scale-105">
            <span>View All Initiatives</span>
            <MoveRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
}