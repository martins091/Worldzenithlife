import { motion } from 'framer-motion';
import aboutImage from '../public/images/hand-tech-background.jpg';
import aboutImageTwo from '../public/images/plant-in-hand.jpg';

export default function About() {
  return (
    <div className="bg-white">
      <div className="max-w-max mx-auto px-4 py-5 lg:py-20">
        
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="text-center my-8 lg:my-16"
        >
          <div className="inline-block mb-4">
            <div className="bg-gradient-to-r from-[#00B4AA]/10 to-[#2C5364]/10 px-4 py-1 rounded-full">
              <p className="text-sm text-[#00B4AA] font-semibold tracking-wide">OUR STORY</p>
            </div>
          </div>
          
          <p className="text-sm md:text-lg max-w-4xl text-center lg:text-center text-gray-600 font-medium mx-auto">
            At Worldzenithlife, we are committed to driving sustainable development and creating 
            lasting impact across communities worldwide. Our focus is on innovative solutions, 
            global partnerships, and empowering local economies for a better tomorrow.
          </p>

          <p className="text-sm md:text-lg max-w-4xl text-center lg:text-center text-gray-500 mt-4 mx-auto">
            Our vision is simple: to build a world where sustainable growth, innovation, 
            and trust create lasting value for generations to come.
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
            alt="Sustainable growth"
            className='h-auto lg:h-[700px] object-cover rounded-2xl shadow-lg'
          />

          {/* Section 1 */}
          <motion.div
            initial={{ x: 60, opacity: 0 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="lg:py-10 flex flex-col justify-center"
          >
            <div className="w-12 h-1 bg-gradient-to-r from-[#00B4AA] to-[#2C5364] mb-6 rounded-full"></div>
            <h2 className='text-2xl md:text-4xl lg:text-6xl text-[#0F2027] font-bold mb-4 max-w-3xl leading-tight'>
              Driving global{' '}
              <span className="bg-gradient-to-r from-[#00B4AA] to-[#2C5364] bg-clip-text text-transparent">
                sustainable change
              </span>
            </h2>

            <p className='text-sm md:text-base text-gray-600 text-justify leading-relaxed'>
              Worldzenithlife focuses on creating innovative solutions that address global challenges 
              while empowering local communities. Through strategic partnerships and sustainable practices, 
              we ensure lasting impact across every initiative we undertake.
            </p>

            <div className="mt-6 flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-[#00B4AA]/10 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[#00B4AA]"></div>
              </div>
              <span className="text-sm text-gray-500">Global reach, local impact</span>
            </div>
          </motion.div>

          {/* Section 2 */}
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeInOut' }}
            className="lg:py-10 flex flex-col justify-center order-last md:order-none"
          >
            <div className="w-12 h-1 bg-gradient-to-r from-[#00B4AA] to-[#2C5364] mb-6 rounded-full"></div>
            <h2 className='text-2xl md:text-4xl lg:text-6xl text-[#0F2027] font-bold mb-4 max-w-3xl leading-tight'>
              Empowering{' '}
              <span className="bg-gradient-to-r from-[#00B4AA] to-[#2C5364] bg-clip-text text-transparent">
                communities worldwide
              </span>
            </h2>

            <p className='text-sm md:text-base text-gray-600 text-justify leading-relaxed'>
              We work hand-in-hand with local communities to create better opportunities, foster innovation, 
              and drive sustainable economic growth. By connecting grassroots initiatives to global networks, 
              Worldzenithlife helps unlock the full potential of people and places.
            </p>

            <div className="mt-6 flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-[#00B4AA]/10 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[#00B4AA]"></div>
              </div>
              <span className="text-sm text-gray-500">Building tomorrow, together</span>
            </div>
          </motion.div>

          {/* Image */}
          <motion.img
            src={aboutImage}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            whileHover={{ scale: 1.03 }}
            alt="Global community"
            className='h-auto lg:h-[700px] object-cover rounded-2xl shadow-lg'
          />

        </div>
      </div>
    </div>
  );
}