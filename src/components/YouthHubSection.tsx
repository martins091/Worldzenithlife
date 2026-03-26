import { Truck, Package, Users, Award, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const services = [
  {
    icon: Package,
    title: 'Agricultural Product Supply',
    description: 'We provide high-quality agricultural products to businesses and bulk buyers.',
  },
  {
    icon: Users,
    title: 'Farmer & Supplier Network',
    description: 'Connect with trusted farmers and suppliers to ensure consistent quality.',
  },
  {
    icon: Truck,
    title: 'Logistics & Delivery',
    description: 'Efficient delivery services to get your products on time and in perfect condition.',
  },
  {
    icon: Award,
    title: 'Bulk Order Fulfillment',
    description: 'Handling small to large-scale orders with flexibility and reliability.',
  },
];

export default function ServicesSection() {
  const navigate = useNavigate();

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A3B2E] mb-4">
            What We Offer
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Reliable sourcing, supply, and delivery of agricultural products for businesses and bulk buyers.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-[#F2F0EA] to-white rounded-2xl p-6 border border-[#009B4C]/20 hover:border-[#009B4C] transition-all group"
              >
                <Icon className="w-10 h-10 text-[#009B4C] mb-4 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
                <h3 className="text-lg font-bold text-[#0A3B2E] mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <button
            onClick={() => {
              navigate('/contact-us');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group inline-flex items-center space-x-2 text-[#009B4C] font-semibold hover:text-[#007A3D] transition-colors"
          >
            <span>Request a Quote</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
}