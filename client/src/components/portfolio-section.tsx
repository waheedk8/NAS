import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const featuredProjects = [
  {
    image: "https://images.unsplash.com/photo-1582735689369-4fe89db645fc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    status: "Completed",
    category: "High-Rise Residential",
    title: "Dubai Creek Harbour Residential Tower",
    location: "Dubai Creek Harbour, Dubai • 2023",
    description: "G+40 residential apartment project featuring complete MEP systems installation including HVAC, electrical distribution, and plumbing systems.",
    scope: ["MEP Installation", "HVAC Systems", "Electrical Works", "Plumbing"]
  },
  {
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    status: "Completed",
    category: "Healthcare Facility",
    title: "Sheikh Khalifa Central Hospital",
    location: "Fujairah, UAE • 2022",
    description: "Complex MEP installation for a major healthcare facility requiring specialized medical gas systems, critical power supply, and advanced HVAC systems.",
    scope: ["Medical Gas Systems", "Critical Power", "HVAC", "Specialized Plumbing"]
  },
  {
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    status: "Completed",
    category: "Commercial Complex",
    title: "Wafi Mall Dubai",
    location: "Dubai, UAE • 2023",
    description: "Comprehensive MEP works for a major shopping mall including retail fit-out, HVAC systems, and facility management services.",
    scope: ["Commercial MEP", "Retail Fit-out", "HVAC", "Facility Management"]
  },
  {
    image: "https://images.unsplash.com/photo-1607400201889-565b1ee75f8e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    status: "Completed",
    category: "Luxury Residential",
    title: "Noya Villas Project",
    location: "Yas Island, Abu Dhabi • 2022",
    description: "High-end villa development with premium MEP systems, smart home integration, and energy-efficient HVAC solutions.",
    scope: ["Luxury MEP", "Smart Systems", "Energy Efficient HVAC", "Premium Plumbing"]
  }
];

const additionalProjects = [
  {
    title: "Sheikh Khalifa Five Star Hotel",
    location: "Al Aqqa, Dibba • 2023",
    description: "G+16 luxury hotel project requiring specialized MEP systems for hospitality including kitchen ventilation, guest room automation, and spa facilities."
  },
  {
    title: "Abu Dhabi Ladies Club",
    location: "Abu Dhabi, UAE • 2022",
    description: "Specialized MEP installation for recreational facility including pool systems, spa facilities, and energy-efficient climate control."
  }
];

export default function PortfolioSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="portfolio" className="py-24 bg-white" data-testid="portfolio-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-full mb-6 shadow-lg">
            <span className="font-semibold">Our Portfolio</span>
          </div>
          <h3 className="text-5xl lg:text-6xl font-black text-gray-900 mb-6 leading-tight" data-testid="portfolio-title">
            Featured <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Projects</span>
          </h3>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Showcasing our expertise across Dubai and UAE's most prestigious developments. From luxury residentials to complex technical installations.
          </p>
          <div className="flex justify-center mt-8">
            <div className="h-1 w-32 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"></div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {featuredProjects.map((project, index) => (
            <Card key={index} className="portfolio-item overflow-hidden shadow-xl border-0 rounded-3xl" data-testid={`portfolio-item-${index}`}>
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-72 object-cover"
              />
              <CardContent className="p-8 lg:p-10">
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    {project.status}
                  </Badge>
                  <span className="text-sm text-muted-foreground">{project.category}</span>
                </div>
                <h4 className="text-2xl lg:text-3xl font-black text-gray-900 mb-3">{project.title}</h4>
                <p className="text-gray-600 font-medium mb-4">{project.location}</p>
                <p className="text-gray-600 mb-6 leading-relaxed">{project.description}</p>
                <div className="mb-6">
                  <h5 className="font-semibold text-card-foreground mb-3">Scope of Work:</h5>
                  <div className="flex flex-wrap gap-2">
                    {project.scope.map((item, scopeIndex) => (
                      <Badge key={scopeIndex} variant="outline" className="bg-primary/10 text-primary">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-16">
          <h4 className="text-2xl font-bold text-foreground mb-8">More Notable Projects</h4>
          <p className="text-muted-foreground mb-8">Our portfolio extends across various sectors in Dubai and UAE</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {additionalProjects.map((project, index) => (
              <Card key={index} className="border border-border p-6" data-testid={`additional-project-${index}`}>
                <h5 className="text-xl font-bold text-foreground mb-2">{project.title}</h5>
                <p className="text-muted-foreground mb-2">{project.location}</p>
                <p className="text-sm text-muted-foreground">{project.description}</p>
              </Card>
            ))}
          </div>
        </div>
        
        <div className="text-center mt-16">
          <h4 className="text-2xl font-bold text-foreground mb-4">Ready to Start Your Next Project?</h4>
          <p className="text-muted-foreground mb-8">Join Dubai's top developers who trust us with their most prestigious MEP projects.</p>
          <Button onClick={scrollToContact} data-testid="start-project-button">
            Start Your Project Today
          </Button>
        </div>
      </div>
    </section>
  );
}
