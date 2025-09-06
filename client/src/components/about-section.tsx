import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Award, 
  Building, 
  Shield, 
  CheckCircle,
  Home,
  Hospital,
  ShoppingCart,
  Bed,
  Factory,
  Users,
  Briefcase
} from "lucide-react";

const certifications = [
  {
    icon: Award,
    title: "DEWA Approved Contractor",
    organization: "Dubai Electricity and Water Authority",
    description: "Authorized for electrical and water infrastructure projects"
  },
  {
    icon: Building,
    title: "Dubai Municipality Certified",
    organization: "Dubai Municipality",
    description: "Certified for construction and MEP works in Dubai"
  },
  {
    icon: Shield,
    title: "ISO 9001:2015",
    organization: "International Organization for Standardization",
    description: "Quality Management System certification"
  }
];

const expertise = [
  { icon: Building, label: "High-Rise Buildings" },
  { icon: Home, label: "Luxury Villas" },
  { icon: Hospital, label: "Healthcare Facilities" },
  { icon: ShoppingCart, label: "Shopping Malls" },
  { icon: Bed, label: "Hotels & Hospitality" },
  { icon: Factory, label: "Industrial Projects" },
  { icon: Users, label: "Recreational Facilities" },
  { icon: Briefcase, label: "Commercial Complexes" }
];

const advantages = [
  "Experienced management team with qualified skilled workforce",
  "Senior engineering team for stage-by-stage quality control",
  "Compliance with local authorities' regulations and codes",
  "Full-service approach from planning to maintenance",
  "24/7 emergency support and facility management",
  "Proven track record of on-time, on-budget delivery"
];

export default function AboutSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="about" className="py-24 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50" data-testid="about-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-2 rounded-full mb-6 shadow-lg">
            <span className="font-semibold">About Our Company</span>
          </div>
          <h3 className="text-5xl lg:text-6xl font-black text-gray-900 mb-6 leading-tight" data-testid="about-title">
            Leading Technical <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">Excellence</span> in Dubai
          </h3>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Specialized in Mechanical, Electrical & Plumbing works, HVAC installations, building maintenance services, and facility management across Dubai and UAE with uncompromising quality standards.
          </p>
          <div className="flex justify-center mt-8">
            <div className="h-1 w-32 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full"></div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center" data-testid="about-stat-experience">
            <div className="text-4xl font-bold text-primary mb-2">10+</div>
            <div className="text-sm text-muted-foreground font-medium">Years of Experience</div>
            <div className="text-xs text-muted-foreground">Serving Dubai & UAE</div>
          </div>
          <div className="text-center" data-testid="about-stat-projects">
            <div className="text-4xl font-bold text-primary mb-2">50+</div>
            <div className="text-sm text-muted-foreground font-medium">Projects Completed</div>
            <div className="text-xs text-muted-foreground">Across various sectors</div>
          </div>
          <div className="text-center" data-testid="about-stat-delivery">
            <div className="text-4xl font-bold text-primary mb-2">100%</div>
            <div className="text-sm text-muted-foreground font-medium">On-Time Delivery</div>
            <div className="text-xs text-muted-foreground">Project completion rate</div>
          </div>
          <div className="text-center" data-testid="about-stat-satisfaction">
            <div className="text-4xl font-bold text-primary mb-2">98%</div>
            <div className="text-sm text-muted-foreground font-medium">Client Satisfaction</div>
            <div className="text-xs text-muted-foreground">Based on feedback</div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <Card className="bg-card p-8">
            <h4 className="text-xl font-bold text-card-foreground mb-4">Our Mission</h4>
            <p className="text-muted-foreground">To deliver service excellence through deep commitment and constant energy, ensuring continuous customer satisfaction while nurturing the talent and dedication of our employees.</p>
          </Card>
          <Card className="bg-card p-8">
            <h4 className="text-xl font-bold text-card-foreground mb-4">Our Vision</h4>
            <p className="text-muted-foreground">Built on experience and innovation, we maintain and strengthen our core engineering business while developing new skills to respond to changing client needs and markets.</p>
          </Card>
          <Card className="bg-card p-8">
            <h4 className="text-xl font-bold text-card-foreground mb-4">Our Values</h4>
            <p className="text-muted-foreground">High standards of health and safety, respect for ethics and environment, quality focus, ongoing improvement, and empowering employees to take initiatives and assume responsibilities.</p>
          </Card>
        </div>
        
        <div className="mb-16">
          <h4 className="text-2xl font-bold text-foreground mb-8 text-center">Certifications & Approvals</h4>
          <p className="text-muted-foreground text-center mb-8">Our certifications demonstrate our commitment to excellence and compliance with UAE standards</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <Card key={index} className="bg-card p-6 text-center" data-testid={`certification-${index}`}>
                <div className="text-primary text-4xl mb-4">
                  <cert.icon size={48} className="mx-auto" />
                </div>
                <h5 className="font-bold text-card-foreground mb-2">{cert.title}</h5>
                <p className="text-sm text-muted-foreground mb-2">{cert.organization}</p>
                <p className="text-xs text-muted-foreground">{cert.description}</p>
              </Card>
            ))}
          </div>
        </div>
        
        <div className="mb-16">
          <h4 className="text-2xl font-bold text-foreground mb-8 text-center">Areas of Expertise</h4>
          <p className="text-muted-foreground text-center mb-8">We specialize in delivering MEP solutions across diverse building types and sectors</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {expertise.map((area, index) => (
              <div key={index} className="text-center" data-testid={`expertise-${index}`}>
                <div className="text-primary text-3xl mb-2">
                  <area.icon size={32} className="mx-auto" />
                </div>
                <div className="text-sm font-medium text-foreground">{area.label}</div>
              </div>
            ))}
          </div>
        </div>
        
        <Card className="bg-card p-8">
          <h4 className="text-2xl font-bold text-card-foreground mb-6 text-center">What Sets Us Apart</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {advantages.map((advantage, index) => (
              <div key={index} className="flex items-start" data-testid={`advantage-${index}`}>
                <CheckCircle className="text-green-500 mt-1 mr-3" size={20} />
                <span className="text-muted-foreground">{advantage}</span>
              </div>
            ))}
          </div>
        </Card>
        
        <div className="text-center mt-16">
          <Button onClick={scrollToContact} data-testid="start-project-today-button">
            Start Your Project Today
          </Button>
        </div>
      </div>
    </section>
  );
}
