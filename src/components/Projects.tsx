import { MoveRight } from 'lucide-react';
import projectImageOne from '../public/images/project-image-one.jpg'
import projectImageTwo from '../public/images/globe.jpg'
import projectImageThree from '../public/images/plant-in-hand.jpg'

const projects = [
  {
    image: projectImageTwo,
    title: 'AGRICULTURAL SUPPLY',
    description: 'Reliable sourcing and delivery of high-quality farm produce',

  },
  {
    image: projectImageOne,
    title: 'FARM PRODUCE DISTRIBUTION',
    description: 'Connecting farmers to markets with efficient distribution channels',

  },
  {
    image: projectImageThree,
    title: 'SMART AGRI SOLUTIONS',
    description: 'Improving agricultural productivity through modern techniques and innovation',

  },
];

export default function ProjectSection() {
  return (
    <section className={`py-24 bg-gradient-to-br from-[#F2F0EA] via-white to-[#C2F0D5]/20`}>
      <div className="max-w-max mx-auto px-4 sm:px-6 lg:px-20">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A3B2E] mb-4">
            Our Services
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            At Agronexx Nat, we provide reliable agricultural solutions focused on quality,
            efficiency, and sustainable growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:mb-20">
          {projects.map((project, idx) => {
            return (
              <div key={idx} className='overflow-hidden'>
                
                <div className="mt-6">
                  <p className='text-[#009B4C] font-semibold'>
                    {project.title}
                  </p>

                  <h2 className='text-2xl font-semibold md:text-4xl my-2 font-heading'>
                    {project.description}
                  </h2>

                  <div className="mt-4 group flex items-center space-x-2 cursor-pointer">
                    <span className="text-lg font-semibold">Learn more</span>
                    <MoveRight
                      className="w-6 h-6 transition-transform duration-300 ease-in-out group-hover:translate-x-2"
                    />
                  </div>
                </div>

              </div>
            )
          })}
        </div>

      </div>
    </section>
  );
}