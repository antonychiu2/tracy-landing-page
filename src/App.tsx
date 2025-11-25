import { useRef } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProblemSections } from './components/ProblemSections';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { Integrations } from './components/Integrations';
import { FAQ } from './components/FAQ';
import { SignupForm } from './components/SignupForm';
import { Footer } from './components/Footer';

function App() {
  const signupRef = useRef<HTMLDivElement>(null);

  const handleScrollToSignup = () => {
    signupRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="w-full">
      <Header onScrollToSignup={handleScrollToSignup} />
      <Hero />
      <ProblemSections />
      <Features />
      <HowItWorks />
      <Integrations />
      <FAQ />
      <SignupForm forwardRef={signupRef} />
      <Footer />
    </div>
  );
}

export default App;
