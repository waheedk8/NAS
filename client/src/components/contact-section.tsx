import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";

interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  projectType: string;
  urgency: string;
  projectDetails: string;
}

export default function ContactSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    projectType: "",
    urgency: "normal",
    projectDetails: ""
  });

  const submitContactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message Sent Successfully!",
        description: "Thank you for your inquiry. We'll contact you within 2 hours during business hours.",
      });
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        company: "",
        projectType: "",
        urgency: "normal",
        projectDetails: ""
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error Sending Message",
        description: error.message || "An error occurred while submitting your request. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.fullName || !formData.email || !formData.phone || !formData.projectType || !formData.projectDetails) {
      toast({
        title: "Missing Required Fields",
        description: "Please fill in all required fields before submitting.",
        variant: "destructive",
      });
      return;
    }

    submitContactMutation.mutate(formData);
  };

  const handleInputChange = (field: keyof ContactFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50" data-testid="contact-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-full mb-6 shadow-lg">
            <Send size={16} />
            <span className="font-semibold">Get In Touch</span>
          </div>
          <h3 className="text-5xl lg:text-6xl font-black text-gray-900 mb-6 leading-tight" data-testid="contact-title">
            Ready to Start Your <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Project?</span>
          </h3>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Contact our experienced team for a free consultation and detailed quote tailored to your specific technical requirements.
          </p>
          <div className="flex justify-center mt-8">
            <div className="h-1 w-32 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full"></div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="space-y-8">
            <h4 className="text-3xl font-bold text-gray-900 mb-8">Contact Information</h4>
            
            <div className="space-y-8">
              <div className="flex items-start bg-white p-6 rounded-2xl shadow-sm border border-blue-100 hover:shadow-md transition-shadow duration-300" data-testid="contact-phone">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center mr-4">
                  <Phone size={20} className="text-white" />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900 mb-1">Phone</h5>
                  <p className="text-gray-700 font-medium mb-1">+971 553 252 758</p>
                  <p className="text-sm text-gray-500">Available 24/7 for emergencies</p>
                </div>
              </div>
              
              <div className="flex items-start bg-white p-6 rounded-2xl shadow-sm border border-blue-100 hover:shadow-md transition-shadow duration-300" data-testid="contact-email">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mr-4">
                  <Mail size={20} className="text-white" />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900 mb-1">Email</h5>
                  <p className="text-gray-700 font-medium mb-1">nastechnicalservice@gmail.com</p>
                  <p className="text-sm text-gray-500">Response within 2 hours</p>
                </div>
              </div>
              
              <div className="flex items-start bg-white p-6 rounded-2xl shadow-sm border border-blue-100 hover:shadow-md transition-shadow duration-300" data-testid="contact-address">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-purple-500 to-violet-500 rounded-xl flex items-center justify-center mr-4">
                  <MapPin size={20} className="text-white" />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900 mb-1">Office</h5>
                  <p className="text-gray-700 font-medium mb-1">Business Bay, Dubai, UAE</p>
                  <p className="text-sm text-gray-500">Dubai, United Arab Emirates</p>
                </div>
              </div>
              
              <div className="flex items-start bg-white p-6 rounded-2xl shadow-sm border border-blue-100 hover:shadow-md transition-shadow duration-300" data-testid="contact-hours">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center mr-4">
                  <Clock size={20} className="text-white" />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900 mb-1">Business Hours</h5>
                  <p className="text-gray-700 font-medium mb-1">Sun - Thu: 8:00 AM - 6:00 PM</p>
                  <p className="text-gray-700 font-medium mb-1">Friday: 8:00 AM - 12:00 PM</p>
                  <p className="text-sm text-gray-500">Emergency support 24/7</p>
                </div>
              </div>
            </div>
            
            <div className="mt-10">
              <h5 className="font-bold text-gray-900 mb-6">Quick Actions</h5>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-0" asChild data-testid="quick-call-button">
                  <a href="tel:+971553252758" className="flex items-center justify-center">
                    <Phone className="mr-3" size={18} />
                    Call Now
                  </a>
                </Button>
                <Button variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-300" asChild data-testid="quick-email-button">
                  <a href="mailto:nastechnicalservice@gmail.com" className="flex items-center justify-center">
                    <Mail className="mr-3" size={18} />
                    Send Email
                  </a>
                </Button>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <Card className="bg-white border-0 shadow-2xl rounded-3xl p-8 lg:p-10">
            <h4 className="text-3xl font-bold text-gray-900 mb-8">Request Free Quote</h4>
            
            <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="fullName">Full Name *</Label>
                  <Input
                    id="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange("fullName", e.target.value)}
                    required
                    data-testid="input-fullName"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    required
                    data-testid="input-email"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    required
                    data-testid="input-phone"
                  />
                </div>
                <div>
                  <Label htmlFor="company">Company/Organization</Label>
                  <Input
                    id="company"
                    type="text"
                    value={formData.company}
                    onChange={(e) => handleInputChange("company", e.target.value)}
                    data-testid="input-company"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="projectType">Project Type *</Label>
                  <Select value={formData.projectType} onValueChange={(value) => handleInputChange("projectType", value)}>
                    <SelectTrigger data-testid="select-projectType">
                      <SelectValue placeholder="Select project type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mep">MEP Installation</SelectItem>
                      <SelectItem value="hvac">HVAC Systems</SelectItem>
                      <SelectItem value="electrical">Electrical Works</SelectItem>
                      <SelectItem value="plumbing">Plumbing Services</SelectItem>
                      <SelectItem value="facility">Facility Management</SelectItem>
                      <SelectItem value="fitout">Fit-Out Services</SelectItem>
                      <SelectItem value="maintenance">Maintenance & Repair</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="urgency">Urgency Level</Label>
                  <Select value={formData.urgency} onValueChange={(value) => handleInputChange("urgency", value)}>
                    <SelectTrigger data-testid="select-urgency">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">Normal (1-2 weeks)</SelectItem>
                      <SelectItem value="urgent">Urgent (1 week)</SelectItem>
                      <SelectItem value="emergency">Emergency (24-48 hours)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div>
                <Label htmlFor="projectDetails">Project Details *</Label>
                <Textarea
                  id="projectDetails"
                  rows={4}
                  value={formData.projectDetails}
                  onChange={(e) => handleInputChange("projectDetails", e.target.value)}
                  placeholder="Please describe your project requirements, timeline, and any specific needs..."
                  required
                  data-testid="textarea-projectDetails"
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-0 text-lg font-semibold" 
                disabled={submitContactMutation.isPending}
                data-testid="submit-button"
              >
                <Send className="mr-3" size={18} />
                {submitContactMutation.isPending ? "Sending..." : "Send Message & Get Quote"}
              </Button>
              
              <p className="text-sm text-gray-500 text-center">
                * Required fields. We'll respond within 2 hours during business hours.
              </p>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}
