import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface SectionWrapperProps {
  id: string;
  children: ReactNode;
  className?: string;
  variant?: 'white' | 'gray';
}

export const SectionWrapper = ({ id, children, className = '', variant = 'white' }: SectionWrapperProps) => {
  const bgColor = variant === 'gray' ? 'bg-gray-50' : 'bg-white';

  return (
    <section id={id} className={`py-20 ${bgColor} ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
};
