import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import campusHero from '@/assets/campus-hero.jpg';

export const Hero = () => {
  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${campusHero})` }}
      >
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>
      
      <div className="relative z-10 container mx-auto px-4 text-center text-primary-foreground">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
          40 Years of Excellence in<br />Technical Education
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
          Shaping Future Engineers and Innovators at DY Patil College of Engineering & Technology
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            Explore Programs
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button size="lg" variant="outline" className="bg-background/10 backdrop-blur-sm border-primary-foreground text-primary-foreground hover:bg-background/20">
            Virtual Tour
          </Button>
        </div>
      </div>
    </section>
  );
};
