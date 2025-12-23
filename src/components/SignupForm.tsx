import { type RefObject } from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../utils/animations';

interface SignupFormProps {
  forwardRef?: RefObject<HTMLDivElement>;
}

export function SignupForm({ forwardRef }: SignupFormProps) {

  return (
    <section
      id="signup-form"
      ref={forwardRef}
      className="py-24 px-4 md:px-12 lg:px-20 xl:px-[100px] bg-white"
    >
      <div className="max-w-2xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            variants={fadeInUp}
          >
            Get early access
          </motion.h2>
          <motion.p
            className="text-lg text-gray-600"
            variants={fadeInUp}
          >
            Limited spots available
          </motion.p>
        </motion.div>

        <motion.div
          className="bg-white rounded-lg border border-gray-200 shadow-sm p-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <div 
            id="hubspot-form"
            className="hs-form-frame" 
            data-region="na1" 
            data-form-id="cfb5ddc0-6745-40ee-9a58-9ac551591ff1" 
            data-portal-id="21015314"
          ></div>
        </motion.div>
      </div>
    </section>
  );
}
