import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import WhyUs from '@/components/WhyUs';
import CommonProblems from '@/components/CommonProblems';
import Process from '@/components/Process';
import RepairDashboard from '@/components/RepairDashboard';
import Reviews from '@/components/Reviews';
import FAQ from '@/components/FAQ';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';

function App() {
  return (
    <div className="relative min-h-screen bg-navy-950 text-slate-200 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <CommonProblems />
        <Process />
        <RepairDashboard />
        <Reviews />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

export default App;
