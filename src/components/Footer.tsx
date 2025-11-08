import { MapPin, Phone, Mail, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { NavLink } from '@/components/NavLink';

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold mb-4">DY Patil College</h3>
            <p className="text-primary-foreground/80 text-sm mb-4">
              An autonomous institute dedicated to excellence in technical education and research, 
              fostering innovation and holistic development.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-accent transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><NavLink to="/about" className="hover:text-accent transition-colors">About Us</NavLink></li>
              <li><NavLink to="/academics" className="hover:text-accent transition-colors">Academics</NavLink></li>
              <li><NavLink to="/admissions" className="hover:text-accent transition-colors">Admissions</NavLink></li>
              <li><NavLink to="/placements" className="hover:text-accent transition-colors">Placements</NavLink></li>
              <li><a href="#" className="hover:text-accent transition-colors">Research</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Student Life</a></li>
            </ul>
          </div>

          {/* Important Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Important</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-accent transition-colors">E-Inventory</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Online Grievance</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Student Login</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Staff Login</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">IQAC</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">NAAC</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <span>Gargoti Road, Vidyanagar, Kolhapur - 416006, Maharashtra, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <a href="tel:+912025678900" className="hover:text-accent transition-colors">+91 20 2567 8900</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <a href="mailto:info@dypcet.edu.in" className="hover:text-accent transition-colors">info@dypcet.edu.in</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2025 DY Patil College of Engineering & Technology. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
