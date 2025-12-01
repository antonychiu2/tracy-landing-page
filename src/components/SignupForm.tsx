import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { supabase, BetaSignup } from '../lib/supabase';
import { Check, AlertCircle } from 'lucide-react';
import { getAnimationVariants } from '../utils/animations';
import { getReferralCode, clearReferralCode } from '../utils/referralTracking';
import { useIsSafari } from '../hooks/useBrowserDetection';

interface SignupFormProps {
  forwardRef?: React.RefObject<HTMLDivElement>;
}

type FormState = 'idle' | 'loading' | 'success' | 'error';

export function SignupForm({ forwardRef }: SignupFormProps) {
  const isSafari = useIsSafari();
  const variants = getAnimationVariants(isSafari);
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [teamSize, setTeamSize] = useState('');
  const [preferredIde, setPreferredIde] = useState('');
  const [formState, setFormState] = useState<FormState>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [lastSubmitTime, setLastSubmitTime] = useState<number>(0);
  const formRef = useRef<HTMLFormElement>(null);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const sanitizeInput = (input: string): string => {
    return input
      .trim()
      .replace(/[<>]/g, '')
      .slice(0, 255);
  };

  const checkRateLimit = (): boolean => {
    const now = Date.now();
    const timeSinceLastSubmit = now - lastSubmitTime;
    return timeSinceLastSubmit >= 60000;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!checkRateLimit()) {
      setErrorMessage('Please wait 60 seconds before submitting again');
      return;
    }

    if (!email.trim()) {
      setErrorMessage('Email is required');
      return;
    }

    if (!validateEmail(email)) {
      setErrorMessage('Please enter a valid email address');
      return;
    }

    const teamSizeOptions = ['small', 'medium', 'large', 'enterprise'];
    const ideOptions = ['cursor', 'vscode', 'other'];

    if (teamSize && !teamSizeOptions.includes(teamSize)) {
      setErrorMessage('Invalid team size selection');
      return;
    }

    if (preferredIde && !ideOptions.includes(preferredIde)) {
      setErrorMessage('Invalid IDE selection');
      return;
    }

    setFormState('loading');
    setLastSubmitTime(Date.now());

    try {
      const referralCode = getReferralCode();

      const signupData: BetaSignup = {
        email: sanitizeInput(email).toLowerCase(),
        first_name: sanitizeInput(firstName) || undefined,
        company_name: sanitizeInput(companyName) || undefined,
        team_size: teamSize || undefined,
        preferred_ide: preferredIde || undefined,
        referred_by: referralCode || undefined,
      };

      const { error } = await supabase
        .from('beta_signups')
        .insert([signupData])
        .select();

      if (error) {
        console.error('Supabase error:', error);
        if (error.message.includes('duplicate') || error.message.includes('unique')) {
          setErrorMessage('This email is already registered for beta access');
        } else if (error.message.includes('JWT')) {
          setErrorMessage('Connection error. Please refresh the page and try again.');
        } else {
          setErrorMessage(`Error: ${error.message}`);
        }
        setFormState('error');
        return;
      }

      setFormState('success');
      setSuccessMessage('Welcome to the Tracy beta! Check your email for next steps.');
      setEmail('');
      setFirstName('');
      setCompanyName('');
      setTeamSize('');
      setPreferredIde('');
      clearReferralCode();

      setTimeout(() => {
        setFormState('idle');
        setSuccessMessage('');
      }, 5000);
    } catch (err) {
      console.error('Signup error:', err);
      setErrorMessage(`Unexpected error: ${err instanceof Error ? err.message : 'Please try again'}`);
      setFormState('error');
    }
  };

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
          viewport={{ once: true, amount: isSafari ? 0.4 : 0.3 }}
          variants={variants.staggerContainer}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            variants={variants.fadeInUp}
          >
            Get early access
          </motion.h2>
          <motion.p
            className="text-lg text-gray-600"
            variants={variants.fadeInUp}
          >
            Limited spots available
          </motion.p>
        </motion.div>

        <motion.div
          className="bg-white rounded-lg border border-gray-200 shadow-sm p-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={variants.scaleIn}
        >
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                Email address <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                disabled={formState === 'loading'}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors disabled:bg-gray-50 disabled:text-gray-500"
                required
              />
            </div>

            <div>
              <label htmlFor="first-name" className="block text-sm font-semibold text-gray-900 mb-2">
                First name
              </label>
              <input
                id="first-name"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Your first name"
                disabled={formState === 'loading'}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors disabled:bg-gray-50 disabled:text-gray-500"
              />
            </div>

            <div>
              <label htmlFor="company" className="block text-sm font-semibold text-gray-900 mb-2">
                Company name
              </label>
              <input
                id="company"
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Your company"
                disabled={formState === 'loading'}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors disabled:bg-gray-50 disabled:text-gray-500"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="team-size" className="block text-sm font-semibold text-gray-900 mb-2">
                  Team size
                </label>
                <select
                  id="team-size"
                  value={teamSize}
                  onChange={(e) => setTeamSize(e.target.value)}
                  disabled={formState === 'loading'}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors disabled:bg-gray-50 disabled:text-gray-500 appearance-none bg-white"
                >
                  <option value="">Select team size</option>
                  <option value="small">Small (1-5)</option>
                  <option value="medium">Medium (6-20)</option>
                  <option value="large">Large (21-100)</option>
                  <option value="enterprise">Enterprise (100+)</option>
                </select>
              </div>

              <div>
                <label htmlFor="ide" className="block text-sm font-semibold text-gray-900 mb-2">
                  Preferred IDE
                </label>
                <select
                  id="ide"
                  value={preferredIde}
                  onChange={(e) => setPreferredIde(e.target.value)}
                  disabled={formState === 'loading'}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors disabled:bg-gray-50 disabled:text-gray-500 appearance-none bg-white"
                >
                  <option value="">Select IDE</option>
                  <option value="cursor">Cursor</option>
                  <option value="vscode">VS Code</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            {errorMessage && (
              <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
                <AlertCircle className="text-red-600 flex-shrink-0" size={20} />
                <p className="text-red-800">{errorMessage}</p>
              </div>
            )}

            {successMessage && (
              <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
                <Check className="text-green-600 flex-shrink-0" size={20} />
                <p className="text-green-800">{successMessage}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={formState === 'loading'}
              className="w-full px-8 py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold rounded-lg transition-colors duration-200"
            >
              {formState === 'loading' ? 'Signing up...' : 'Sign up for early access'}
            </button>

            <p className="text-xs text-gray-500 text-center">
              Get early access. Limited spots available.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
