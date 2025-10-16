import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';
import { useState } from 'react';

interface ActionCardProps {
  icon: LucideIcon;
  title: string;
  index: number;
}

export const ActionCard = ({ icon: Icon, title, index }: ActionCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
        type: "spring",
        stiffness: 100,
      }}
      whileHover={{ 
        y: -8,
        transition: { duration: 0.3, type: "spring", stiffness: 300 } 
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-100 relative overflow-hidden group"
    >
      {/* Animated background gradient on hover */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-sky-50 to-blue-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        initial={{ scale: 0, borderRadius: "100%" }}
        animate={isHovered ? { scale: 2, borderRadius: "0%" } : { scale: 0, borderRadius: "100%" }}
        transition={{ duration: 0.6 }}
      />
      
      <div className="relative z-10">
        <motion.div
          className="w-14 h-14 bg-gradient-to-br from-sky-100 to-blue-100 rounded-xl flex items-center justify-center mb-4"
          whileHover={{ 
            rotate: [0, -10, 10, -10, 0],
            scale: 1.1,
          }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            animate={isHovered ? { scale: [1, 1.2, 1] } : { scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Icon className="w-7 h-7 text-sky-600" />
          </motion.div>
        </motion.div>
        <h3 className="text-gray-800">{title}</h3>
      </div>

      {/* Shimmer effect */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent"
        initial={{ x: "-100%" }}
        animate={{ x: isHovered ? "100%" : "-100%" }}
        transition={{ duration: 0.6 }}
      />
    </motion.div>
  );
};
