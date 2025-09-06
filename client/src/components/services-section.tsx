import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Wrench, 
  Wind, 
  Zap, 
  Droplets, 
  Hammer, 
  ClipboardCheck, 
  ArrowRight,
  Check,
  Sparkles,
  Star,
  Rocket
} from "lucide-react";

const services = [
  {
    icon: Wrench,
    title: "MEP Works",
    description: "Complete Mechanical, Electrical & Plumbing solutions for construction projects. From design to installation and commissioning.",
    features: ["System Design", "Installation", "Commissioning", "Maintenance"]
  },
  {
    icon: Wind,
    title: "HVAC Systems",
    description: "Professional heating, ventilation, and air conditioning systems for optimal indoor climate control and energy efficiency.",
    features: ["Ductwork Installation", "Chilled Water Systems", "Ventilation", "Energy Optimization"]
  },
  {
    icon: Zap,
    title: "Electrical Works",
    description: "Complete electrical installations from power distribution to lighting systems, ensuring safety and compliance with UAE standards.",
    features: ["Power Distribution", "Lighting Systems", "Panel Installation", "Testing & Commissioning"]
  },
  {
    icon: Droplets,
    title: "Plumbing Services",
    description: "Comprehensive plumbing solutions including water supply, drainage systems, and sewage management for all building types.",
    features: ["Water Supply Systems", "Drainage Solutions", "Sewage Management", "Pipe Installation"]
  },
  {
    icon: Hammer,
    title: "Fit-Out Services",
    description: "Complete interior fit-out solutions for commercial and residential spaces with focus on functionality and aesthetics.",
    features: ["Interior Design", "Space Planning", "Installation", "Project Management"]
  },
  {
    icon: ClipboardCheck,
    title: "Facility Management",
    description: "Ongoing maintenance and management services to ensure optimal performance of your building systems year-round.",
    features: ["Preventive Maintenance", "Emergency Support", "Performance Monitoring", "24/7 Service"]
  }
];

export default function ServicesSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToPortfolio = () => {
    const element = document.getElementById("portfolio");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-24 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50" data-testid="services-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Enhanced Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-full mb-6 shadow-lg">
            <Sparkles size={16} />
            <span className="font-semibold">Our Expertise</span>
          </div>
          <h3 className="text-5xl lg:text-6xl font-black text-gray-900 mb-6 leading-tight" data-testid="services-title">
            Comprehensive <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">MEP Solutions</span>
          </h3>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            From concept to completion, we deliver world-class MEP services that meet Dubai's demanding construction standards and exceed client expectations with innovative engineering solutions.
          </p>
          <div className="flex justify-center mt-8">
            <div className="h-1 w-32 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
          </div>
        </div>
        
        {/* Enhanced Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <Card key={index} className="group service-card relative bg-white border-0 shadow-xl hover:shadow-2xl overflow-hidden" data-testid={`service-card-${index}`}>
              {/* Card Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              
              {/* Icon Background */}
              <div className="absolute top-6 right-6 w-20 h-20 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110"></div>
              
              <CardContent className="relative p-8 z-10">
                {/* Enhanced Icon */}
                <div className="mb-6 relative">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-lg group-hover:scale-110 transition-all duration-300">
                    <service.icon size={32} className="text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 delay-200">
                    <Star size={12} className="text-white" />
                  </div>
                </div>
                
                <h4 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">{service.title}</h4>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                
                {/* Enhanced Feature List */}
                <div className="space-y-3 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-sm text-gray-700 group-hover:text-gray-900 transition-colors duration-300">
                      <div className="flex-shrink-0 w-5 h-5 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mr-3">
                        <Check className="text-white" size={12} />
                      </div>
                      <span className="font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
                
                {/* Enhanced CTA Button */}
                <button 
                  onClick={scrollToContact}
                  className="group/btn inline-flex items-center gap-2 text-blue-600 font-bold hover:text-purple-600 transition-all duration-300 group-hover:gap-3"
                  data-testid={`service-learn-more-${index}`}
                >
                  <span>Learn More</span>
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center group-hover/btn:scale-110 transition-transform duration-300">
                    <ArrowRight className="text-white" size={14} />
                  </div>
                </button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Enhanced CTA Section */}
        <div className="relative">
          {/* Background Elements */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl opacity-5"></div>
          <div className="absolute top-8 left-8 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl"></div>
          <div className="absolute bottom-8 right-8 w-40 h-40 bg-purple-500/10 rounded-full blur-2xl"></div>
          
          <div className="relative text-center py-16 px-8 rounded-3xl border border-blue-100 bg-white/50 backdrop-blur-sm">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-4 py-2 rounded-full mb-6 font-semibold">
              <Rocket size={16} />
              <span>Custom Solutions</span>
            </div>
            <h4 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Need a Custom MEP Solution?</h4>
            <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Every project is unique. Let our experienced engineers create a tailored MEP solution that meets your specific requirements, timeline, and budget with cutting-edge technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button 
                onClick={scrollToContact} 
                className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 text-lg font-bold rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 border-0"
                data-testid="discuss-project-button"
              >
                <span className="flex items-center gap-3">
                  <Rocket size={20} />
                  Discuss Your Project
                </span>
              </Button>
              <Button 
                variant="outline" 
                onClick={scrollToPortfolio} 
                className="group border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 text-lg font-bold rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300"
                data-testid="view-work-button"
              >
                <span className="flex items-center gap-3">
                  <Star size={20} />
                  View Our Work
                </span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
