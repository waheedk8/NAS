import { Wrench, Phone, Mail, MapPin, Clock, Award, Building, Shield } from "lucide-react";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-slate-900 text-white relative overflow-hidden" data-testid="footer">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 opacity-50"></div>
      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3csvg width='20' height='20' xmlns='http://www.w3.org/2000/svg'%3e%3cg fill='white' fill-opacity='0.1'%3e%3ccircle cx='2' cy='2' r='1'/%3e%3c/g%3e%3c/svg%3e")`,
          backgroundRepeat: 'repeat'
        }}></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-2 rounded-lg mr-3">
                <Wrench className="text-white" size={24} />
              </div>
              <div className="text-2xl font-bold text-white">Nibras Al Sama</div>
              <div className="text-sm text-gray-300 font-medium">Technical Services LLC</div>
            </div>
            <p className="text-gray-300 mb-6 text-sm leading-relaxed">
              Premier technical services company delivering excellence in Mechanical, Electrical & Plumbing solutions across Dubai and UAE with uncompromising quality and professionalism.
            </p>
            <div className="flex space-x-4 mb-6">
              <div className="flex items-center text-sm text-gray-300">
                <Award className="mr-2 text-yellow-400" size={16} />
                DEWA Certified
              </div>
            </div>
            <div className="flex space-x-4">
              <div className="flex items-center text-sm text-gray-300">
                <Shield className="mr-2 text-green-400" size={16} />
                ISO 9001:2015
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Services</h4>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => scrollToSection("services")}
                  className="text-gray-300 hover:text-blue-400 transition-colors text-sm"
                  data-testid="footer-nav-mep"
                >
                  MEP Installation
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("services")}
                  className="text-gray-300 hover:text-blue-400 transition-colors text-sm"
                  data-testid="footer-nav-hvac"
                >
                  HVAC Systems
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("services")}
                  className="text-gray-300 hover:text-blue-400 transition-colors text-sm"
                  data-testid="footer-nav-electrical"
                >
                  Electrical Works
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("services")}
                  className="text-gray-300 hover:text-blue-400 transition-colors text-sm"
                  data-testid="footer-nav-plumbing"
                >
                  Plumbing Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("services")}
                  className="text-gray-300 hover:text-blue-400 transition-colors text-sm"
                  data-testid="footer-nav-facility"
                >
                  Facility Management
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Company</h4>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => scrollToSection("about")}
                  className="text-gray-300 hover:text-blue-400 transition-colors text-sm"
                  data-testid="footer-nav-about"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("portfolio")}
                  className="text-gray-300 hover:text-blue-400 transition-colors text-sm"
                  data-testid="footer-nav-projects"
                >
                  Our Projects
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("contact")}
                  className="text-gray-300 hover:text-blue-400 transition-colors text-sm"
                  data-testid="footer-nav-contact"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("contact")}
                  className="text-gray-300 hover:text-blue-400 transition-colors text-sm"
                  data-testid="footer-nav-quote"
                >
                  Get Quote
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start">
                <Phone className="text-blue-400 mt-1 mr-3" size={16} />
                <div>
                  <p className="text-gray-300 text-sm">+971 553 252 758</p>
                  <p className="text-gray-400 text-xs">24/7 Emergency Support</p>
                </div>
              </div>
              <div className="flex items-start">
                <Mail className="text-blue-400 mt-1 mr-3" size={16} />
                <div>
                  <p className="text-gray-300 text-sm">nastechnicalservice@gmail.com</p>
                  <p className="text-gray-400 text-xs">Response within 2 hours</p>
                </div>
              </div>
              <div className="flex items-start">
                <MapPin className="text-blue-400 mt-1 mr-3" size={16} />
                <div>
                  <p className="text-gray-300 text-sm">Business Bay, Dubai</p>
                  <p className="text-gray-400 text-xs">United Arab Emirates</p>
                </div>
              </div>
              <div className="flex items-start">
                <Clock className="text-blue-400 mt-1 mr-3" size={16} />
                <div>
                  <p className="text-gray-300 text-sm">Sun-Thu: 8AM-6PM</p>
                  <p className="text-gray-400 text-xs">Fri: 8AM-12PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} Nibras Al Sama Technical Services LLC. All rights reserved. | DEWA Approved Contractor | Dubai Municipality Certified
            </div>
            <div className="flex items-center space-x-6">
              <div className="flex items-center text-xs text-gray-400">
                <Building className="mr-2 text-blue-400" size={14} />
                Licensed & Insured
              </div>
              <div className="flex items-center text-xs text-gray-400">
                <Award className="mr-2 text-yellow-400" size={14} />
                ISO Certified
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
