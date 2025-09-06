import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Award, Building, Shield, MessageSquare, Settings, Star, CheckCircle, TrendingUp } from "lucide-react";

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
      className="relative min-h-screen flex items-center overflow-hidden"
      data-testid="hero-section"
    >
      {/* Modern Background with Parallax Effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110 animate-slow-zoom"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')"
        }}
      />
      
      {/* Enhanced Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/95 via-slate-900/90 to-blue-900/95" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-green-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white z-10">
        
        {/* Enhanced Badge Section */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-wrap justify-center gap-3">
            <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-black border-0 px-4 py-2 text-sm font-semibold hover:shadow-lg transition-all duration-300 animate-fade-in">
              <Award className="mr-2" size={16} />
              DEWA Approved Contractor
            </Badge>
            <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0 px-4 py-2 text-sm font-semibold hover:shadow-lg transition-all duration-300 animate-fade-in delay-200">
              <Star className="mr-2" size={16} />
              5-Star Rated
            </Badge>
            <Badge className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-0 px-4 py-2 text-sm font-semibold hover:shadow-lg transition-all duration-300 animate-fade-in delay-300">
              <TrendingUp className="mr-2" size={16} />
              Industry Leader
            </Badge>
          </div>
        </div>
        
        {/* Enhanced Main Title */}
        <div className="mb-8">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-4 animate-slide-up" data-testid="hero-title">
            <span className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
              Dubai's Leading
            </span>
            <br />
            <span className="bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent animate-gradient-flow">
              Technical Services
            </span>
          </h1>
          
          <div className="flex justify-center mb-6">
            <div className="h-1 w-24 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-pulse"></div>
          </div>
        </div>
        
        {/* Enhanced Description */}
        <p className="text-xl sm:text-2xl lg:text-3xl mb-12 max-w-4xl mx-auto text-blue-100 leading-relaxed font-light animate-fade-in-up delay-500" data-testid="hero-description">
          Delivering <span className="font-semibold text-yellow-400">excellence</span> in Mechanical, Electrical & Plumbing solutions across Dubai and UAE with <span className="font-semibold text-green-400">premium quality</span> and professional expertise.
        </p>
        
        {/* Enhanced Certifications */}
        <div className="flex flex-wrap justify-center items-center gap-6 mb-12 animate-fade-in-up delay-700">
          <div className="flex items-center text-sm bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20 hover:bg-white/20 transition-all duration-300">
            <Shield className="mr-2 text-green-400" size={18} />
            <span className="font-medium">DEWA Certified</span>
          </div>
          <div className="flex items-center text-sm bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20 hover:bg-white/20 transition-all duration-300">
            <Building className="mr-2 text-blue-400" size={18} />
            <span className="font-medium">Dubai Municipality</span>
          </div>
          <div className="flex items-center text-sm bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20 hover:bg-white/20 transition-all duration-300">
            <Award className="mr-2 text-yellow-400" size={18} />
            <span className="font-medium">ISO 9001:2015</span>
          </div>
          <div className="flex items-center text-sm bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20 hover:bg-white/20 transition-all duration-300">
            <CheckCircle className="mr-2 text-green-400" size={18} />
            <span className="font-medium">100% On-Time</span>
          </div>
        </div>
        
        {/* Enhanced CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in-up delay-1000">
          <Button 
            onClick={() => scrollToSection("contact")}
            className="group relative bg-gradient-to-r from-yellow-500 to-orange-500 text-black px-10 py-6 text-lg font-bold rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 border-0 overflow-hidden"
            data-testid="request-quote-button"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            <span className="relative flex items-center">
              <MessageSquare className="mr-3" size={24} />
              Request Free Quote
            </span>
          </Button>
          <Button 
            onClick={() => scrollToSection("services")}
            className="group relative bg-white/10 backdrop-blur-sm text-white px-10 py-6 text-lg font-bold rounded-xl hover:bg-white/20 border-2 border-white/30 hover:border-white/50 hover:shadow-2xl hover:scale-105 transition-all duration-300"
            data-testid="explore-services-button"
          >
            <span className="relative flex items-center">
              <Settings className="mr-3" size={24} />
              Explore Services
            </span>
          </Button>
        </div>
        
        {/* Trust Indicators */}
        <div className="mt-16 animate-fade-in-up delay-1200">
          <p className="text-blue-200 text-sm mb-4">Trusted by Dubai's Top Developers</p>
          <div className="flex justify-center items-center space-x-8 opacity-60">
            <div className="text-xs bg-white/5 rounded-lg px-3 py-2">50+ Projects</div>
            <div className="text-xs bg-white/5 rounded-lg px-3 py-2">10+ Years</div>
            <div className="text-xs bg-white/5 rounded-lg px-3 py-2">100% Success</div>
            <div className="text-xs bg-white/5 rounded-lg px-3 py-2">24/7 Support</div>
          </div>
        </div>
      </div>
    </section>
  );
}
