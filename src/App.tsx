import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { SectionWrapper } from './components/SectionWrapper';
import { ActionCard } from './components/ActionCard';
import { ContactForm } from './components/ContactForm';
import { ScrollToTop } from './components/ScrollToTop';
import { Toaster } from './components/ui/sonner';
import {
  Heart,
  Users,
  BookOpen,
  Headphones,
  Home,
  Search,
  HandHeart,
  Clock,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Copy,
  Check,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

const actions = [
  { icon: Clock, title: 'Całodobowa opieka interwencyjna' },
  { icon: Headphones, title: 'Wsparcie psychologiczne i pedagogiczne' },
  { icon: BookOpen, title: 'Organizacja zajęć edukacyjnych i rozwojowych' },
  { icon: Users, title: 'Współpraca z ośrodkami pomocy społecznej' },
  { icon: Heart, title: 'Promocja pieczy zastępczej' },
  { icon: Search, title: 'Aktywne poszukiwanie rodzin adopcyjnych' },
  { icon: Home, title: 'Pomoc w powrocie dzieci do rodzin biologicznych lub znalezieniu rodzin zastępczych' },
];

const CopyButton = ({ text, label }: { text: string; label: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl">
      <span className="text-gray-700 flex-1">{label}</span>
      <button
        onClick={handleCopy}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
      >
        {copied ? (
          <>
            <Check className="w-4 h-4 text-green-600" />
            <span className="text-green-600">Skopiowano!</span>
          </>
        ) : (
          <>
            <Copy className="w-4 h-4 text-gray-600" />
            <span className="text-gray-600">Kopiuj</span>
          </>
        )}
      </button>
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />

      {/* O nas Section */}
      <SectionWrapper id="o-nas" variant="white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-sky-100 to-blue-100 rounded-full mb-6"
              whileHover={{ scale: 1.1 }}
              animate={{ 
                boxShadow: [
                  "0 0 0 0 rgba(14, 165, 233, 0.4)",
                  "0 0 0 10px rgba(14, 165, 233, 0)",
                  "0 0 0 0 rgba(14, 165, 233, 0)"
                ]
              }}
              transition={{ 
                boxShadow: { duration: 2, repeat: Infinity } 
              }}
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Heart className="w-8 h-8 text-sky-600" />
              </motion.div>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-gray-800 mb-6"
            >
              O nas
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-600 leading-relaxed mb-6"
            >
              Fundacja "Spełnione marzenie" prowadzi Rodzinny Interwencyjny Ośrodek Opiekuńczy (RIOO), którego celem jest zapewnienie bezpieczeństwa, opieki i wsparcia dzieciom znajdującym się w kryzysowych sytuacjach. Działamy z pasją i zaangażowaniem, aby każde dziecko mogło poczuć się kochane i bezpieczne.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-sky-600"
            >
              Dajemy dzieciom dom pełen miłości.
            </motion.p>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Misja Section */}
      <SectionWrapper id="misja" variant="gray">
        <div className="max-w-4xl mx-auto text-center relative">
          {/* Background decoration */}
          <motion.div
            className="absolute -top-10 -left-10 w-32 h-32 bg-sky-200/30 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-200/30 rounded-full blur-3xl"
            animate={{
              scale: [1.3, 1, 1.3],
              opacity: [0.6, 0.3, 0.6],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <motion.div
              className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-sky-100 to-blue-100 rounded-full mb-6"
              whileHover={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
            >
              <HandHeart className="w-8 h-8 text-sky-600" />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-gray-800 mb-6"
            >
              Nasza misja
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-600 leading-relaxed"
            >
              Naszym celem jest zapewnienie opieki dzieciom potrzebującym wsparcia w sytuacjach kryzysowych. Wspieramy rozwój emocjonalny i psychiczny dzieci, współpracujemy z rodzinami i instytucjami, by każde dziecko mogło wrócić do bezpiecznego środowiska. Promujemy pieczę zastępczą oraz zajmujemy się aktywnym poszukiwaniem rodzin adopcyjnych.
            </motion.p>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Działania Section */}
      <SectionWrapper id="dzialania" variant="white">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-sky-100 to-blue-100 rounded-full mb-6"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <Users className="w-8 h-8 text-sky-600" />
            </motion.div>
            <h2 className="text-gray-800 mb-4">Nasze działania</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Kompleksowe wsparcie dla dzieci i rodzin w potrzebie
            </p>
          </motion.div>
        </div>

        {/* First row: 4 cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {actions.slice(0, 4).map((action, index) => (
            <ActionCard key={index} icon={action.icon} title={action.title} index={index} />
          ))}
        </div>

        {/* Second row: 3 cards centered */}
        <div className="flex justify-center">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl">
            {actions.slice(4).map((action, index) => (
              <ActionCard key={index + 4} icon={action.icon} title={action.title} index={index + 4} />
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Wsparcie Section */}
      <SectionWrapper id="wsparcie" variant="gray">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <motion.div
              className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-sky-100 to-blue-100 rounded-full mb-6"
              whileHover={{ scale: 1.2 }}
              animate={{ 
                rotate: [0, 5, -5, 0],
              }}
              transition={{ 
                rotate: { duration: 3, repeat: Infinity, ease: "easeInOut" }
              }}
            >
              <HandHeart className="w-8 h-8 text-sky-600" />
            </motion.div>
            <h2 className="text-gray-800 mb-4">Wesprzyj nas</h2>
            <p className="text-gray-600 mb-8">
              Twoje wsparcie pomaga nam tworzyć bezpieczny dom dla dzieci w potrzebie
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 rounded-2xl shadow-xl space-y-4 relative overflow-hidden"
          >
            {/* Animated background gradient */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-sky-50/50 to-blue-50/50"
              animate={{
                backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "linear",
              }}
            />
            
            <div className="relative z-10">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <CopyButton
                  text="62 1160 2202 0000 0006 7769 6299"
                  label="Numer konta: 62 1160 2202 0000 0006 7769 6299"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                <CopyButton text="507 602 302" label="Nr BLIK: 507 602 302" />
              </motion.div>

              <div className="pt-6">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-sky-600 to-blue-600 text-white py-4 rounded-xl hover:from-sky-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl relative overflow-hidden group"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6 }}
                  />
                  <span className="relative z-10 flex items-center justify-center">
                    <HandHeart className="w-5 h-5 mr-2" />
                    Wesprzyj nas
                  </span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Kontakt Section */}
      <SectionWrapper id="kontakt" variant="white">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-sky-100 to-blue-100 rounded-full mb-6">
              <Mail className="w-8 h-8 text-sky-600" />
            </div>
            <h2 className="text-gray-800 mb-4">Kontakt</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Jesteśmy dostępni dla Ciebie. Skontaktuj się z nami w dowolny sposób.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div className="bg-gradient-to-br from-sky-50 to-blue-50 p-8 rounded-2xl border border-sky-100">
              <h3 className="text-gray-800 mb-6">Fundacja – Spełnione Marzenie</h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-sky-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-700">ul. Wojciechów 67A</p>
                    <p className="text-gray-700">59-623 Wojciechów</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-sky-600 flex-shrink-0" />
                  <a
                    href="mailto:fundacja.rioo@gmail.com"
                    className="text-gray-700 hover:text-sky-600 transition-colors"
                  >
                    fundacja.rioo@gmail.com
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-sky-600 flex-shrink-0" />
                  <div>
                    <p className="text-gray-700">Telefon interwencyjny: 507 602 302</p>
                    <p className="text-gray-700">Telefon do współpracy: 694 870 503</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-sky-200">
                  <p className="text-gray-600">KRS: 0001187871</p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex-1 flex flex-col justify-center">
              <h4 className="text-gray-800 mb-6">Media społecznościowe</h4>
              <div className="flex gap-4 justify-center lg:justify-start">
                <motion.a
                  whileHover={{ scale: 1.1, y: -3 }}
                  href="#"
                  className="w-12 h-12 bg-gradient-to-br from-sky-100 to-blue-100 rounded-full flex items-center justify-center text-sky-600 hover:from-sky-600 hover:to-blue-600 hover:text-white transition-all duration-300"
                >
                  <Facebook className="w-5 h-5" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1, y: -3 }}
                  href="#"
                  className="w-12 h-12 bg-gradient-to-br from-sky-100 to-blue-100 rounded-full flex items-center justify-center text-sky-600 hover:from-sky-600 hover:to-blue-600 hover:text-white transition-all duration-300"
                >
                  <Instagram className="w-5 h-5" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1, y: -3 }}
                  href="#"
                  className="w-12 h-12 bg-gradient-to-br from-sky-100 to-blue-100 rounded-full flex items-center justify-center text-sky-600 hover:from-sky-600 hover:to-blue-600 hover:text-white transition-all duration-300"
                >
                  <Twitter className="w-5 h-5" />
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <div>
            <ContactForm />
          </div>
        </div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 rounded-2xl overflow-hidden shadow-xl"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2509.8!2d16.4!3d51.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTHCsDAyJzAwLjAiTiAxNsKwMjQnMDAuMCJF!5e0!3m2!1spl!2spl!4v1234567890"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Lokalizacja Fundacji"
          ></iframe>
        </motion.div>
      </SectionWrapper>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 relative overflow-hidden">
        {/* Animated background */}
        <motion.div
          className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-sky-500 via-blue-500 to-sky-500"
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            backgroundSize: '200% 100%',
          }}
        />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h4 className="mb-4">Fundacja – Spełnione Marzenie</h4>
              <p className="text-gray-400 mb-4">
                Tworzymy dom pełen miłości i bezpieczeństwa dla dzieci w kryzysowych sytuacjach.
              </p>
              <div className="flex gap-3">
                <motion.a
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-sky-600 hover:text-white transition-all duration-300"
                >
                  <Facebook className="w-5 h-5" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.2, rotate: -5 }}
                  whileTap={{ scale: 0.9 }}
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-sky-600 hover:text-white transition-all duration-300"
                >
                  <Instagram className="w-5 h-5" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-sky-600 hover:text-white transition-all duration-300"
                >
                  <Twitter className="w-5 h-5" />
                </motion.a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h4 className="mb-4">Szybkie linki</h4>
              <div className="space-y-2">
                {['O nas', 'Misja', 'Działania', 'Wsparcie', 'Kontakt'].map((link, index) => (
                  <motion.button
                    key={link}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                    onClick={() =>
                      document.querySelector(`#${link.toLowerCase().replace(' ', '-')}`)?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="block text-gray-400 hover:text-white transition-colors"
                  >
                    {link}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h4 className="mb-4">Kontakt</h4>
              <div className="space-y-2 text-gray-400">
                <p>ul. Wojciechów 67A</p>
                <p>59-623 Wojciechów</p>
                <p>KRS: 0001187871</p>
                <p className="mt-3">fundacja.rioo@gmail.com</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="border-t border-gray-800 pt-8 text-center text-gray-400"
          >
            <p>&copy; {new Date().getFullYear()} Fundacja – Spełnione Marzenie. Wszelkie prawa zastrzeżone.</p>
          </motion.div>
        </div>
      </footer>

      <Toaster position="top-right" />
      <ScrollToTop />
    </div>
  );
}
