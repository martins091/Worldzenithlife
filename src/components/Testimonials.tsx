import { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, Globe, Users, Heart } from 'lucide-react';
import imageOne from '../public/images/male-testimonials.webp';
import imageTwo from '../public/images/female-testimonials.webp';
import imageThree from '../public/images/male-testimonials-two.webp';

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: "Dr. Amina Diallo",
      role: "Sustainability Director",
      location: "Senegal",
      image: imageOne,
      rating: 5,
      text: "Worldzenithlife has transformed how we approach sustainable development. Their global perspective combined with local action has created measurable impact in our communities.",
      impact: "15+ communities impacted",
      video: false
    },
    {
      id: 2,
      name: "Prof. James O. Williams",
      role: "Global Partnerships Lead",
      location: "United Kingdom",
      image: imageTwo,
      rating: 5,
      text: "Partnering with Worldzenithlife has been a game-changer. Their innovative solutions and commitment to excellence have helped us scale our impact across borders.",
      impact: "25+ international partners",
      video: false
    },
    {
      id: 3,
      name: "Maria Chen",
      role: "Community Organizer",
      location: "Philippines",
      image: imageThree,
      rating: 5,
      text: "The dedication and professionalism of the Worldzenithlife team is unmatched. They truly care about creating lasting change and empowering local communities.",
      impact: "10K+ lives improved",
      video: false
    },
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const goToTestimonial = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-24 bg-gradient-to-br from-[#F8FAFC] via-white to-[#E8F4F8] relative overflow-hidden">
      
      {/* Light Background Elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-[#00B4AA]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#00B4AA]/3 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#2C5364]/5 rounded-full blur-3xl"></div>

      {/* Subtle Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-[10%] w-1 h-1 bg-[#00B4AA]/30 rounded-full animate-ping"></div>
        <div className="absolute top-40 right-[15%] w-1.5 h-1.5 bg-[#00B4AA]/20 rounded-full animate-ping delay-500"></div>
        <div className="absolute bottom-32 left-[20%] w-1 h-1 bg-[#00B4AA]/30 rounded-full animate-ping delay-1000"></div>
        <div className="absolute top-60 right-[25%] w-2 h-2 bg-[#2C5364]/20 rounded-full animate-ping delay-700"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-8 lg:mb-16">
          <div className="inline-flex items-center gap-2 bg-white shadow-sm px-4 py-2 rounded-full border border-[#00B4AA]/20 text-sm font-medium mb-6">
            <Star className="w-4 h-4 text-[#00B4AA] fill-[#00B4AA]" />
            <span className="text-gray-600">Global Impact Stories</span>
          </div>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-[#0F2027] mb-4">
            What Our{' '}
            <span className="bg-gradient-to-r from-[#00B4AA] to-[#2C5364] bg-clip-text text-transparent">
              Global Partners
            </span>{' '}
            Say
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real stories from changemakers, organizations, and communities working with Worldzenithlife to create lasting impact.
          </p>
        </div>

        {/* Main Card */}
        <div className="max-w-5xl mx-auto mb-12">
          <div className="bg-white rounded-3xl p-4 lg:p-8 border border-gray-100 shadow-xl overflow-hidden">
            <div className="grid md:grid-cols-5 gap-8 p-4 lg:p-8 md:p-12">
              
              {/* Left - Profile Section */}
              <div className="md:col-span-2 flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#00B4AA] to-[#2C5364] rounded-full blur-md opacity-20"></div>
                  <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-[#00B4AA]/20 shadow-xl">
                    <img 
                      src={currentTestimonial.image} 
                      alt={currentTestimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-[#0F2027] mb-1">
                  {currentTestimonial.name}
                </h3>

                <p className="text-[#00B4AA] font-medium mb-1">
                  {currentTestimonial.role}
                </p>

                <div className="flex items-center gap-1 text-gray-500 text-sm mb-4">
                  <Globe className="w-3 h-3" />
                  <span>{currentTestimonial.location}</span>
                </div>

                <div className="flex gap-1 mb-4">
                  {[...Array(currentTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#00B4AA] text-[#00B4AA]" />
                  ))}
                </div>

                <div className="bg-[#00B4AA]/10 text-[#00B4AA] px-4 py-2 rounded-full text-sm font-medium border border-[#00B4AA]/20">
                  {currentTestimonial.impact}
                </div>
              </div>

              {/* Right - Testimonial Text */}
              <div className="md:col-span-3 flex flex-col justify-center">
                <Quote className="w-12 h-12 text-[#00B4AA]/20 mb-4 hidden md:flex" />

                <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6 text-center md:text-left">
                  "{currentTestimonial.text}"
                </p>

                <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-100">
                  
                  {/* Navigation Buttons */}
                  <div className="flex gap-2">
                    <button 
                      onClick={prevTestimonial} 
                      className="p-2 rounded-full bg-gray-100 hover:bg-[#00B4AA]/10 hover:scale-110 transition-all duration-300"
                    >
                      <ChevronLeft className="w-5 h-5 text-gray-600" />
                    </button>

                    <button 
                      onClick={nextTestimonial} 
                      className="p-2 rounded-full bg-gray-100 hover:bg-[#00B4AA]/10 hover:scale-110 transition-all duration-300"
                    >
                      <ChevronRight className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>

                  {/* Dot Indicators */}
                  <div className="flex gap-2">
                    {testimonials.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => goToTestimonial(index)}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          index === currentIndex 
                            ? 'w-8 bg-gradient-to-r from-[#00B4AA] to-[#2C5364]' 
                            : 'w-2 bg-gray-300 hover:bg-gray-400'
                        }`}
                      />
                    ))}
                  </div>

                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Small Cards - Testimonial Previews */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              onClick={() => goToTestimonial(index)}
              className={`group bg-white rounded-2xl p-6 border transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-xl ${
                index === currentIndex 
                  ? 'border-[#00B4AA]/50 shadow-md' 
                  : 'border-gray-100 hover:border-[#00B4AA]/30'
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-[#00B4AA]/20 group-hover:ring-[#00B4AA]/40 transition-all"
                />
                <div>
                  <h4 className="font-bold text-[#0F2027] group-hover:text-[#00B4AA] transition-colors">
                    {testimonial.name}
                  </h4>
                  <p className="text-xs text-gray-500">{testimonial.role}</p>
                </div>
              </div>

              <p className="text-gray-600 text-sm line-clamp-3 group-hover:text-gray-700 transition-colors">
                "{testimonial.text.substring(0, 100)}..."
              </p>
              
              <div className="mt-3 flex items-center gap-1 text-xs text-gray-400">
                <Heart className="w-3 h-3 text-[#00B4AA]" />
                <span>{testimonial.impact}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-3 bg-white shadow-sm px-6 py-3 rounded-full border border-gray-100">
            <Users className="w-4 h-4 text-[#00B4AA]" />
            <span className="text-gray-500 text-sm">Join 25,000+ changemakers worldwide</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TestimonialsSection;