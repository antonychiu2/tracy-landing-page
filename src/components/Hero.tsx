import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Check, AlertCircle, Sparkles } from 'lucide-react';

type FormState = 'idle' | 'loading' | 'success' | 'error';

export function Hero() {
  const [email, setEmail] = useState('');
  const [formState, setFormState] = useState<FormState>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('Please enter a valid email address');
      return;
    }

    setFormState('loading');

    try {
      const { error } = await supabase
        .from('beta_signups')
        .insert([{ email: email.toLowerCase().trim() }])
        .select();

      if (error) {
        if (error.message.includes('duplicate') || error.message.includes('unique')) {
          setErrorMessage('This email is already registered');
        } else {
          setErrorMessage('Something went wrong. Please try again.');
        }
        setFormState('error');
        return;
      }

      setFormState('success');
      setEmail('');
      setTimeout(() => setFormState('idle'), 5000);
    } catch (err) {
      setErrorMessage('Something went wrong. Please try again.');
      setFormState('error');
    }
  };

  return (
    <section className="relative min-h-screen bg-gray-900 flex items-center justify-center px-4 pt-24 pb-16">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 -top-48 -left-48 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute w-96 h-96 -bottom-48 -right-48 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm font-medium mb-8">
          <Sparkles size={16} />
          <span>AI-Powered Developer Analytics</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
          Finally See What AI<br />Is Really Doing in<br />Your Codebase
        </h1>

        <p className="text-lg md:text-xl text-gray-400 mb-12 leading-relaxed max-w-2xl mx-auto">
          Track every AI-generated line, understand prompts, and optimize your team's AI coding workflow
        </p>

        <div className="max-w-md mx-auto">
          {formState === 'success' ? (
            <div className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-lg mb-4">
              <Check className="text-green-400 flex-shrink-0" size={20} />
              <p className="text-green-400 text-sm">Thanks! Check your email for next steps.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  disabled={formState === 'loading'}
                  className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors disabled:opacity-50"
                  required
                />
                <button
                  type="submit"
                  disabled={formState === 'loading'}
                  className="px-6 py-3 bg-white hover:bg-gray-100 text-gray-900 font-semibold rounded-lg transition-colors disabled:opacity-50 whitespace-nowrap"
                >
                  {formState === 'loading' ? 'Signing up...' : 'Sign up'}
                </button>
              </div>

              {errorMessage && (
                <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                  <AlertCircle className="text-red-400 flex-shrink-0" size={16} />
                  <p className="text-red-400 text-sm">{errorMessage}</p>
                </div>
              )}

              <p className="text-sm text-gray-500">
                Sign up and relax, easy to use and free for 100 users
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
