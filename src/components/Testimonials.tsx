import { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import imageOne from '../public/images/male-testimonials.webp';
import imageTwo from '../public/images/female-testimonials.webp';
import imageThree from '../public/images/male-testimonials-two.webp';

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
  {
    id: 1,
    name: "Ibrahim Sani",
    role: "Maize Farmer",
    location: "Kaduna, Nigeria",
    image: imageOne,
    rating: 5,
    text: "Agronexx Nat has completely changed how I sell my produce. I now have consistent buyers and better pricing. It has improved my income and given me more stability.",
    impact: "Supplies 3+ tons monthly",
    video: false
  },
  {
    id: 2,
    name: "Kemi Ogunleye",
    role: "Food Distributor",
    location: "Lagos, Nigeria",
    image: imageTwo,
    rating: 5,
    text: "Sourcing farm produce is now stress-free. Agronexx Nat delivers quality products on time, helping me meet demand and keep my customers satisfied.",
    impact: "Distributes to 50+ retailers",
    video: false
  },
  {
    id: 3,
    name: "Sadiq Musa",
    role: "Grain Merchant",
    location: "Kano, Nigeria",
    image: imageThree,
    rating: 5,
    text: "Consistency and reliability stand out. I receive exactly what I order without delays. This has helped me grow my business and build trust with my buyers.",
    impact: "Handles bulk orders weekly",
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

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-24 bg-gradient-to-br from-[#009B4C] to-[#0A3B2E] relative overflow-hidden">
      
      <div className="absolute top-0 left-0 w-72 h-72 bg-[#009B4C]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#009B4C]/5 rounded-full blur-3xl"></div>

      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-8 lg:mb-16">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm font-medium mb-6">
            <Star className="w-4 h-4 fill-white" />
            <span>Trusted by Farmers & Buyers</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            What Our Partners Say
          </h2>

          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Real feedback from farmers, distributors, and partners working with Agronexx Nat.
          </p>
        </div>

        {/* Main Card */}
        <div className="max-w-5xl mx-auto mb-12">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-4 lg:p-8 border border-white/20 shadow-2xl overflow-hidden">
            <div className="grid md:grid-cols-5 gap-8 p-4 lg:p-8 md:p-12">
              
              {/* Left */}
              <div className="md:col-span-2 flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-[#009B4C]/20 shadow-xl">
                    <img 
                      src={currentTestimonial.image} 
                      alt={currentTestimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-1">
                  {currentTestimonial.name}
                </h3>

                <p className="text-white/80 font-medium mb-1">
                  {currentTestimonial.role}
                </p>

                <p className="text-white/70 text-sm mb-4">
                  {currentTestimonial.location}
                </p>

                <div className="flex gap-1 mb-4">
                  {[...Array(currentTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <div className="bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium">
                  {currentTestimonial.impact}
                </div>
              </div>

              {/* Right */}
              <div className="md:col-span-3 flex flex-col justify-center">
                <Quote className="w-12 h-12 text-white/70 mb-4 hidden md:flex" />

                <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-6 text-center">
                  {currentTestimonial.text}
                </p>

                <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/20">
                  
                  <div className="flex gap-2">
                    <button onClick={prevTestimonial} className="p-2 rounded-full bg-white/20 hover:bg-white/30">
                      <ChevronLeft className="w-5 h-5 text-white" />
                    </button>

                    <button onClick={nextTestimonial} className="p-2 rounded-full bg-white/20 hover:bg-white/30">
                      <ChevronRight className="w-5 h-5 text-white" />
                    </button>
                  </div>

                  <div className="flex gap-2">
                    {testimonials.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => goToTestimonial(index)}
                        className={`h-2 rounded-full ${
                          index === currentIndex ? 'w-8 bg-white' : 'w-2 bg-white/40'
                        }`}
                      />
                    ))}
                  </div>

                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Small Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              onClick={() => goToTestimonial(index)}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 cursor-pointer hover:bg-white/20 transition"
            >
              <div className="flex items-center gap-3 mb-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-bold text-white">{testimonial.name}</h4>
                  <p className="text-sm text-white/70">{testimonial.role}</p>
                </div>
              </div>

              <p className="text-white/80 text-sm line-clamp-3">
                {testimonial.text}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TestimonialsSection;