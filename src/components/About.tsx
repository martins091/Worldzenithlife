import { motion } from 'framer-motion';
import aboutImage from '../public/images/hand-tech-background.jpg';
import aboutImageTwo from '../public/images/plant-in-hand.jpg';

export default function About() {
  return (
    <div className="bg-gray-50">
      <div className="max-w-max mx-auto px-4 py-5 lg:py-20">
        
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="text-center my-8 lg:my-16"
        >
          <p className="text-sm md:text-lg max-w-4xl text-center lg:text-justify text-gray-600 font-semibold mx-auto">
            At Agronexx Nat, we are committed to delivering high-quality agricultural products while
            building strong connections between farms and markets. Our focus is on natural farming,
            efficient supply chains, and reliable distribution that supports farmers, businesses,
            and consumers.
          </p>

          <p className="text-sm md:text-lg max-w-4xl text-center hidden lg:flex text-gray-600 font-semibold mx-auto">
            Our vision is simple: to grow a sustainable agricultural ecosystem where quality,
            innovation, and trust drive long-term value. We are not just producing — we are building
            a smarter future for agriculture.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-32 lg:px-20">
          
          {/* Image */}
          <motion.img
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            whileHover={{ scale: 1.03 }}
            src={aboutImageTwo}
            alt=""
            className='h-auto lg:h-[700px] object-cover'
          />

          {/* Section 1 */}
          <motion.div
            initial={{ x: 60, opacity: 0 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="lg:py-10 flex flex-col justify-center"
          >
            <h2 className='text-2xl md:text-4xl lg:text-7xl text-[#009B4C] font-bold mb-4 max-w-3xl'>
              Delivering quality agricultural products
            </h2>

            <p className='text-sm md:text-lg text-gray-700 text-justify'>
              Agronexx Nat focuses on sourcing and supplying high-quality farm produce to meet the
              needs of individuals and businesses. Through efficient processes and trusted
              partnerships, we ensure consistency, freshness, and value across our supply chain.
            </p>
          </motion.div>

          {/* Section 2 */}
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeInOut' }}
            className="lg:py-10 flex flex-col justify-center"
          >
            <h2 className='text-2xl md:text-4xl lg:text-7xl text-[#009B4C] font-bold mb-4 max-w-3xl'>
              Empowering farmers and growing markets
            </h2>

            <p className='text-sm md:text-lg text-gray-700 text-justify'>
              We work closely with farmers to create better market access, fair opportunities,
              and sustainable growth. By connecting local production to wider markets, Agronexx Nat
              helps unlock the full potential of agriculture.
            </p>
          </motion.div>

          {/* Image */}
          <motion.img
            src={aboutImage}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            whileHover={{ scale: 1.03 }}
            alt=""
            className='h-auto lg:h-[700px] object-cover'
          />

        </div>
      </div>
    </div>
  );
}