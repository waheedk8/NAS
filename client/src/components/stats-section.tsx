export default function StatsSection() {
  return (
    <section className="py-16 bg-white" data-testid="stats-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center" data-testid="stat-experience">
            <div className="text-4xl font-bold text-primary mb-2">10+</div>
            <div className="text-sm text-muted-foreground font-medium">Years Experience</div>
            <div className="text-xs text-muted-foreground">Serving Dubai & UAE</div>
          </div>
          <div className="text-center" data-testid="stat-projects">
            <div className="text-4xl font-bold text-primary mb-2">50+</div>
            <div className="text-sm text-muted-foreground font-medium">Projects Completed</div>
            <div className="text-xs text-muted-foreground">Across various sectors</div>
          </div>
          <div className="text-center" data-testid="stat-delivery">
            <div className="text-4xl font-bold text-primary mb-2">100%</div>
            <div className="text-sm text-muted-foreground font-medium">On-Time Delivery</div>
            <div className="text-xs text-muted-foreground">Project completion rate</div>
          </div>
          <div className="text-center" data-testid="stat-support">
            <div className="text-4xl font-bold text-primary mb-2">24/7</div>
            <div className="text-sm text-muted-foreground font-medium">Support Available</div>
            <div className="text-xs text-muted-foreground">Emergency response</div>
          </div>
        </div>
        
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Trusted by</p>
          <h3 className="text-2xl font-bold text-foreground">Dubai's Top Developers</h3>
        </div>
      </div>
    </section>
  );
}
