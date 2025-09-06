import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Wrench, Award, Star } from "lucide-react";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-white/95 backdrop-blur-lg shadow-2xl border-b border-blue-100" 
          : "bg-white/90 backdrop-blur-sm shadow-lg"
      }`}
      data-testid="navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Enhanced Logo */}
          <div className="flex items-center group cursor-pointer" onClick={() => scrollToSection("home")}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg shadow-lg group-hover:shadow-xl transition-all duration-300">
                <Wrench className="text-white" size={28} />
              </div>
            </div>
            <div className="ml-3">
              <div className="text-2xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Nibras Al Sama
              </div>
              <div className="text-xs text-gray-500 font-medium -mt-1">Technical Services LLC</div>
            </div>
          </div>
          
          {/* Enhanced Desktop Navigation */}
          <div className="hidden lg:block">
            <div className="flex items-center space-x-2">
              {[
                { id: "home", label: "Home" },
                { id: "services", label: "Services" },
                { id: "portfolio", label: "Portfolio" },
                { id: "about", label: "About" },
                { id: "contact", label: "Contact" }
              ].map((item, index) => (
                <button 
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="relative px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-all duration-300 rounded-lg hover:bg-blue-50 group"
                  data-testid={`nav-${item.id}`}
                >
                  <span className="relative z-10">{item.label}</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                </button>
              ))}
            </div>
          </div>
          
          {/* Enhanced CTA Section */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center text-xs text-gray-600 bg-yellow-50 px-3 py-1 rounded-full border border-yellow-200">
              <Star className="mr-1 text-yellow-500" size={12} />
              <span className="font-medium">5-Star Rated</span>
            </div>
            <Button className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-0">
              <a href="tel:+971553252758" className="flex items-center" data-testid="call-button">
                <Phone className="mr-2 group-hover:animate-pulse" size={18} />
                <span className="font-semibold">Call Now</span>
              </a>
            </Button>
          </div>
          
          {/* Enhanced Mobile Menu Button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="relative w-12 h-12 rounded-xl border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-300"
              data-testid="mobile-menu-toggle"
            >
              <div className="relative">
                {isMenuOpen ? (
                  <X size={24} className="text-gray-700" />
                ) : (
                  <Menu size={24} className="text-gray-700" />
                )}
              </div>
            </Button>
          </div>
        </div>
      </div>
      
      {/* Enhanced Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-lg border-t border-blue-100 shadow-2xl" data-testid="mobile-menu">
          <div className="px-4 py-6 space-y-4">
            {[
              { id: "home", label: "Home" },
              { id: "services", label: "Services" },
              { id: "portfolio", label: "Portfolio" },
              { id: "about", label: "About" },
              { id: "contact", label: "Contact" }
            ].map((item, index) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl font-medium transition-all duration-300"
                data-testid={`mobile-nav-${item.id}`}
              >
                {item.label}
              </button>
            ))}
            
            {/* Mobile CTA */}
            <div className="pt-4 border-t border-gray-200">
              <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl shadow-lg font-semibold text-lg">
                <a href="tel:+971553252758" className="flex items-center justify-center w-full" data-testid="mobile-call-button">
                  <Phone className="mr-3" size={20} />
                  Call Now - 24/7 Support
                </a>
              </Button>
              <div className="flex items-center justify-center mt-3 text-xs text-gray-600">
                <Award className="mr-2 text-yellow-500" size={14} />
                <span>DEWA Certified • ISO 9001:2015</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
