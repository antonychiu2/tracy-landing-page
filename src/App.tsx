import { useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProblemSections } from './components/ProblemSections';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { Integrations } from './components/Integrations';
import { FAQ } from './components/FAQ';
import { SignupForm } from './components/SignupForm';
import { Footer } from './components/Footer';
import { DownloadSignups } from './components/DownloadSignups';
import { detectAndStoreReferralCode } from './utils/referralTracking';

function App() {
  useEffect(() => {
    detectAndStoreReferralCode();
  }, []);

  return (
    <div className="w-full">
      <Header />
      <Hero />
      <ProblemSections />
      <Features />
      <HowItWorks />
      <Integrations />
      <FAQ />
      <SignupForm />
      <Footer />
      <DownloadSignups />
    </div>
  );
}

export default App;
