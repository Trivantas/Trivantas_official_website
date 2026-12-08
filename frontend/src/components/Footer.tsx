import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative bg-slate-950 text-slate-100 border-t border-slate-800/80 overflow-hidden">
      {/* Background bluish ambient glows matching hero section */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-950 to-slate-950 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Company Info */}
          <div className="lg:col-span-1 text-center md:text-left flex flex-col items-center md:items-start">
            <div className="mb-4 flex items-center justify-center md:justify-start space-x-2">
              <img src="/images/Icon-Color.png" alt="Trivantas Logo" className="h-12 w-12 object-contain" />
              <div className="text-left">
                <h3 className="text-2xl font-bold mb-0 leading-none">Trivantas</h3>
                <p className="text-primary-foreground/80 text-sm mt-1">One Stop Solution</p>
              </div>
            </div>
            <p className="text-primary-foreground/80 mb-6 leading-relaxed max-w-sm">
              Your trusted partner for comprehensive industrial hardware solutions.
              Building reliable partnerships that go beyond business.
            </p>
            <div className="flex justify-center md:justify-start space-x-4 w-full">
              <a href="https://www.linkedin.com/company/trivantas/" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/60 hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://www.instagram.com/_trivantas_?igsh=MWVxaG53b3hleXBieg==" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/60 hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-primary-foreground/80 hover:text-primary transition-colors"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-primary-foreground/80 hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-primary-foreground/80 hover:text-primary transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/blogs" className="text-primary-foreground/80 hover:text-primary transition-colors">
                  Blogs & Insights
                </Link>
              </li>
              <li>
                <Link to="/careers" className="text-primary-foreground/80 hover:text-primary transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-primary-foreground/80 hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href="/TRIVANTAS_Flipbook.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/80 hover:text-primary transition-colors"
                >
                  Flipbook
                </a>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div className="text-center md:text-left">
            <h4 className="text-lg font-semibold mb-4 text-white">Solutions</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/products/sensors" className="text-slate-300 hover:text-primary transition-colors">
                  Level Sensors
                </Link>
              </li>
              <li>
                <Link to="/products/filtration" className="text-slate-300 hover:text-primary transition-colors">
                  Filtration Systems
                </Link>
              </li>
              <li>
                <Link to="/products/water-treatment" className="text-slate-300 hover:text-primary transition-colors">
                  Water Treatment Plants
                </Link>
              </li>
              <li>
                <Link to="/products/handling" className="text-slate-300 hover:text-primary transition-colors">
                  Material Handling
                </Link>
              </li>
              <li>
                <Link to="/products/lubrication-systems" className="text-slate-300 hover:text-primary transition-colors">
                  Lubrication Systems
                </Link>
              </li>
              <li>
                <Link to="/products/spare-parts" className="text-slate-300 hover:text-primary transition-colors">
                  Spare Parts
                </Link>
              </li>
              <li>
                <Link to="/products/spm" className="text-slate-300 hover:text-primary transition-colors">
                  SPM Machines
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="text-center md:text-left flex flex-col items-center md:items-start">
            <h4 className="text-lg font-semibold mb-4 text-white">Contact Info</h4>
            <div className="space-y-4 w-full flex flex-col items-center md:items-start">

              <div className="flex flex-col md:flex-row items-center md:items-start space-y-2 md:space-y-0 md:space-x-3 text-center md:text-left">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
                <div className="flex flex-col items-center md:items-start">
                  <h5 className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-1">Pune Plant</h5>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Trivantas,+Kanjane+Nagar,+Ghar+society+Road,+677,+Tal,+Mulshi,+Uravade,+Maharashtra+412115"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-300 text-sm hover:text-primary transition-colors block text-center md:text-left"
                  >
                    Trivantas, 677, Kanjane Nagar,<br />Ghar society Road, Tal, Mulshi,<br />Uravade, Maharashtra 412115
                  </a>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center md:items-start space-y-2 md:space-y-0 md:space-x-3 text-center md:text-left">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
                <div className="flex flex-col items-center md:items-start">
                  <h5 className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-1">Gujarat Office</h5>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=167+%26+168+Aadhya+2,+Andada,+Ankleshwar,+Gujarat+393002"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-300 text-sm hover:text-primary transition-colors block text-center md:text-left"
                  >
                    167 & 168 Aadhya 2, Andada,<br />Ankleshwar, Gujarat - 393002
                  </a>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center md:items-start space-y-2 md:space-y-0 md:space-x-3 text-center md:text-left">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
                <div className="flex flex-col items-center md:items-start">
                  <h5 className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-1">Reg. Address</h5>
                  <p className="text-slate-300 text-sm block max-w-xs">
                    Trivantas, 01, Dabhade Garage, Parola Road, Bhadgaon, Jalgaon - 424105
                  </p>
                </div>
              </div>


              <div className="flex items-center justify-center md:justify-start space-x-3 w-full">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <a
                  href="tel:+917028165428"
                  className="text-primary-foreground/80 text-sm hover:text-primary transition-colors"
                >
                  7028165428
                </a>
              </div>

              <div className="flex items-center justify-center md:justify-start space-x-3 w-full">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=sales@trivantas.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/80 text-sm hover:text-primary transition-colors"
                >
                  sales@trivantas.com
                </a>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Bar: Legal Links on Left, Centered Copyright */}
        <div className="border-t border-slate-800 mt-12 pt-8 grid grid-cols-1 md:grid-cols-3 items-center gap-4 text-xs text-slate-400">
          <div className="flex items-center justify-center md:justify-start gap-6">
            <Link
              to="/privacy-policy"
              className="text-slate-400 hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms-of-service"
              className="text-slate-400 hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              Terms of Service
            </Link>
          </div>

          <p className="text-slate-500 text-center">
            © {new Date().getFullYear()} Trivantas. All rights reserved.
          </p>

          <div className="hidden md:block" aria-hidden="true" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;