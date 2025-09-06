import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Award, Building, Shield, MessageSquare, Settings } from "lucide-react";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center"
      data-testid="hero-section"
    >
      {/* Professional MEP engineering workspace background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')"
        }}
      />
      <div className="absolute inset-0 hero-gradient" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <div className="mb-6">
          <Badge variant="secondary" className="bg-white/20 backdrop-blur-sm text-white border-white/30">
            <Award className="mr-2" size={16} />
            DEWA Approved Contractor
          </Badge>
        </div>
        
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" data-testid="hero-title">
          Dubai's Leading<br />
          <span className="text-yellow-400">MEP Contractor</span>
        </h1>
        
        <p className="text-xl sm:text-2xl mb-8 max-w-3xl mx-auto text-white/90" data-testid="hero-description">
          Delivering excellence in Mechanical, Electrical & Plumbing solutions across Dubai and UAE for over 10 years.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <div className="flex items-center text-sm">
            <Shield className="mr-2" size={16} />
            DEWA Certified
          </div>
          <div className="flex items-center text-sm">
            <Building className="mr-2" size={16} />
            Dubai Municipality
          </div>
          <div className="flex items-center text-sm">
            <Award className="mr-2" size={16} />
            ISO 9001:2015
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            onClick={() => scrollToSection("contact")}
            className="bg-yellow-500 text-black px-8 py-4 hover:bg-yellow-400 font-semibold"
            data-testid="request-quote-button"
          >
            <MessageSquare className="mr-2" size={20} />
            Request Free Quote
          </Button>
          <Button 
            onClick={() => scrollToSection("services")}
            variant="secondary"
            className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 hover:bg-white/30 border-white/30 font-semibold"
            data-testid="explore-services-button"
          >
            <Settings className="mr-2" size={20} />
            Explore Services
          </Button>
        </div>
      </div>
    </section>
  );
}
