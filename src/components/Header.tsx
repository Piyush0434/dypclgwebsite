import { useState } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { NavLink } from '@/components/NavLink';
import collegeLogo from '@/assets/college-logo.png';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background shadow-md">
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-2">
          <div className="flex flex-wrap justify-between items-center text-sm">
            <div className="flex items-center gap-4">
              <a href="tel:+912025678900" className="flex items-center gap-2 hover:text-accent-foreground transition-colors">
                <Phone className="h-4 w-4" />
                <span>+91 20 2567 8900</span>
              </a>
              <a href="mailto:info@dypcet.edu.in" className="flex items-center gap-2 hover:text-accent-foreground transition-colors">
                <Mail className="h-4 w-4" />
                <span>info@dypcet.edu.in</span>
              </a>
            </div>
            <div className="flex items-center gap-4">
              <span>Accredited by NAAC with A+ Grade</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <NavLink to="/" className="flex items-center gap-3">
            <img src={collegeLogo} alt="DYP College Logo" className="h-16 w-16" />
            <div>
              <h1 className="text-xl font-bold text-primary">D Y PATIL</h1>
              <p className="text-sm text-muted-foreground">College of Engineering & Technology</p>
              <p className="text-xs text-muted-foreground">An Autonomous Institute</p>
            </div>
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            <NavLink 
              to="/" 
              className="text-foreground hover:text-primary transition-colors font-medium"
              activeClassName="text-primary"
            >
              Home
            </NavLink>
            <NavLink 
              to="/about" 
              className="text-foreground hover:text-primary transition-colors font-medium"
              activeClassName="text-primary"
            >
              About Us
            </NavLink>
            <NavLink 
              to="/academics" 
              className="text-foreground hover:text-primary transition-colors font-medium"
              activeClassName="text-primary"
            >
              Academics
            </NavLink>
            <NavLink 
              to="/admissions" 
              className="text-foreground hover:text-primary transition-colors font-medium"
              activeClassName="text-primary"
            >
              Admissions
            </NavLink>
            <NavLink 
              to="/placements" 
              className="text-foreground hover:text-primary transition-colors font-medium"
              activeClassName="text-primary"
            >
              Placements
            </NavLink>
            <NavLink 
              to="/contact" 
              className="text-foreground hover:text-primary transition-colors font-medium"
              activeClassName="text-primary"
            >
              Contact
            </NavLink>
            <NavLink to="/admissions">
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Apply Now</Button>
            </NavLink>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-foreground hover:text-primary transition-colors"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-border pt-4">
            <div className="flex flex-col gap-4">
              <NavLink 
                to="/" 
                className="text-foreground hover:text-primary transition-colors font-medium"
                activeClassName="text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </NavLink>
              <NavLink 
                to="/about" 
                className="text-foreground hover:text-primary transition-colors font-medium"
                activeClassName="text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                About Us
              </NavLink>
              <NavLink 
                to="/academics" 
                className="text-foreground hover:text-primary transition-colors font-medium"
                activeClassName="text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                Academics
              </NavLink>
              <NavLink 
                to="/admissions" 
                className="text-foreground hover:text-primary transition-colors font-medium"
                activeClassName="text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                Admissions
              </NavLink>
              <NavLink 
                to="/placements" 
                className="text-foreground hover:text-primary transition-colors font-medium"
                activeClassName="text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                Placements
              </NavLink>
              <NavLink 
                to="/contact" 
                className="text-foreground hover:text-primary transition-colors font-medium"
                activeClassName="text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </NavLink>
              <NavLink to="/admissions" onClick={() => setIsMenuOpen(false)}>
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground w-full">Apply Now</Button>
              </NavLink>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
