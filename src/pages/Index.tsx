import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Academics } from '@/components/Academics';
import { Facilities } from '@/components/Facilities';
import { News } from '@/components/News';
import { Events } from '@/components/Events';
import { ContactForm } from '@/components/ContactForm';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-[140px]">
        <Hero />
        <About />
        <Academics />
        <Facilities />
        <News />
        <Events />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
