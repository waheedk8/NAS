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
  Check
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
    <section id="services" className="py-20 bg-muted" data-testid="services-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Our Expertise</Badge>
          <h3 className="text-4xl font-bold text-foreground mb-6" data-testid="services-title">
            Comprehensive MEP Solutions
          </h3>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From concept to completion, we deliver world-class MEP services that meet Dubai's demanding construction standards and exceed client expectations.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="service-card bg-card shadow-md" data-testid={`service-card-${index}`}>
              <CardContent className="p-8">
                <div className="text-primary text-4xl mb-6">
                  <service.icon size={48} />
                </div>
                <h4 className="text-xl font-bold text-card-foreground mb-4">{service.title}</h4>
                <p className="text-muted-foreground mb-6">{service.description}</p>
                <div className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                      <Check className="text-green-500 mr-2" size={16} />
                      {feature}
                    </div>
                  ))}
                </div>
                <button 
                  onClick={scrollToContact}
                  className="text-primary font-semibold hover:text-primary/80 transition-colors flex items-center"
                  data-testid={`service-learn-more-${index}`}
                >
                  Learn More <ArrowRight className="ml-2" size={16} />
                </button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <h4 className="text-2xl font-bold text-foreground mb-4">Need a Custom MEP Solution?</h4>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Every project is unique. Let our experienced engineers create a tailored MEP solution that meets your specific requirements, timeline, and budget.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={scrollToContact} data-testid="discuss-project-button">
              Discuss Your Project
            </Button>
            <Button variant="secondary" onClick={scrollToPortfolio} data-testid="view-work-button">
              View Our Work
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
