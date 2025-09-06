import { Wrench } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="flex items-center mb-4">
            <img 
              src="https://avatars.githubusercontent.com/in/1201222?s=120&u=2686cf91179bbafbc7a71bfbc43004cf9ae1acea&v=4" 
              alt="Emergent Logo" 
              className="w-8 h-8 rounded mr-2" 
            />
            <span className="text-sm text-background/80">Made with Emergent</span>
          </div>
          <p className="text-sm text-background/60 mb-4">
            This is the frontend only preview. Please explore the app while we are Spinning up Servers in the background.
          </p>
          <div className="text-2xl font-bold text-background mb-2">
            <Wrench className="inline mr-2" size={24} />
            MEP Dubai
          </div>
          <p className="text-background/80 text-sm">
            Dubai's Leading MEP Contractor - Excellence in Every Project
          </p>
        </div>
      </div>
    </footer>
  );
}
