import { motion, useScroll, useTransform } from 'motion/react';
import logoImage from 'figma:asset/288bd507d03a5bb845b0276f190fb82c3b0f4115.png';
import heroImage from 'figma:asset/2ef198bb0b0ebb0ce89ed5e7ff06bba30632df8d.png';
import backgroundImage from 'figma:asset/191c1a3e5f6e932344f1dc5c4a51d0babf8560f3.png';

export const HeroSection = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
    >
      {/* Blurred background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          filter: 'blur(15px)',
          transform: 'scale(1.1)',
        }}
      />
      
      {/* White overlay to create 50% blur effect */}
      <div className="absolute inset-0 bg-white/50" />
      
      <motion.div style={{ y, opacity }} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-8 lg:mb-0"
            >
              <img
                src={logoImage}
                alt="Fundacja Spełnione Marzenie Logo"
                className="w-full max-w-md mx-auto lg:mx-0 h-auto"
              />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-gray-800 mb-6"
            >
              Tworzymy dom pełen miłości i bezpieczeństwa
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-gray-600 mb-8"
            >
              Rodzinny Interwencyjny Ośrodek Opiekuńczy
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.querySelector('#kontakt')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-3 bg-sky-600 text-white rounded-full hover:bg-sky-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Skontaktuj się z nami
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.querySelector('#wsparcie')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-3 bg-white text-sky-600 border-2 border-sky-600 rounded-full hover:bg-sky-50 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center"
              >
                Wesprzyj nas
              </motion.button>
            </motion.div>
          </div>

          {/* Right side - Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative z-20"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="relative rounded-2xl overflow-hidden shadow-xl border border-gray-100 bg-white"
            >
              <img
                src={heroImage}
                alt="Dłoń dziecka trzymająca rękę rodzica - symbol troski i bezpieczeństwa"
                className="w-full h-[500px] object-cover relative z-10"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/10 to-transparent z-20"></div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-6 h-10 border-2 border-sky-600 rounded-full flex justify-center pt-2"
        >
          <div className="w-1.5 h-3 bg-sky-600 rounded-full"></div>
        </motion.div>
      </motion.div>
    </section>
  );
};
