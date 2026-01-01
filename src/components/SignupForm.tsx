import { type RefObject, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../utils/animations';

declare global {
  interface Window {
    hbspt?: {
      forms: {
        create: (options: {
          region: string;
          portalId: string;
          formId: string;
          target: string;
        }) => void;
      };
    };
  }
}

interface SignupFormProps {
  forwardRef?: RefObject<HTMLDivElement>;
}

export function SignupForm({ forwardRef }: SignupFormProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const initializeForm = () => {
      if (window.hbspt) {
        try {
          window.hbspt.forms.create({
            region: "na1",
            portalId: "21015314",
            formId: "cfb5ddc0-6745-40ee-9a58-9ac551591ff1",
            target: "#hubspot-form"
          });
          setIsLoading(false);
        } catch (err) {
          console.error('Error initializing HubSpot form:', err);
          setError('Failed to load signup form. Please refresh the page.');
          setIsLoading(false);
        }
      } else {
        const checkInterval = setInterval(() => {
          if (window.hbspt) {
            clearInterval(checkInterval);
            initializeForm();
          }
        }, 100);

        setTimeout(() => {
          clearInterval(checkInterval);
          if (!window.hbspt) {
            setError('Failed to load signup form. Please refresh the page.');
            setIsLoading(false);
          }
        }, 10000);

        return () => clearInterval(checkInterval);
      }
    };

    initializeForm();
  }, []);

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
          {isLoading && (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
              <p className="mt-4 text-gray-600">Loading form...</p>
            </div>
          )}
          {error && (
            <div className="text-center py-8">
              <p className="text-red-600">{error}</p>
            </div>
          )}
          <div
            id="hubspot-form"
            className="hs-form-frame"
            style={{ display: isLoading || error ? 'none' : 'block' }}
          ></div>
        </motion.div>
      </div>
    </section>
  );
}
