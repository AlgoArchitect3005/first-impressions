import { ArrowDown, Sparkles, Music, Award } from "lucide-react";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      
      {/* Floating icons */}
      <div className="absolute top-1/4 left-1/4 animate-float stagger-1">
        <div className="p-3 rounded-xl glass card-shadow">
          <Music className="w-6 h-6 text-primary" />
        </div>
      </div>
      <div className="absolute top-1/3 right-1/4 animate-float stagger-3">
        <div className="p-3 rounded-xl glass card-shadow">
          <Award className="w-6 h-6 text-accent" />
        </div>
      </div>
      <div className="absolute bottom-1/3 left-1/3 animate-float stagger-5">
        <div className="p-3 rounded-xl glass card-shadow">
          <Sparkles className="w-6 h-6 text-primary" />
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center text-center">
          {/* Avatar */}
          <div className="relative mb-8 animate-scale-in">
            <div className="w-40 h-40 md:w-48 md:h-48 rounded-full bg-gradient-primary p-1 animate-pulse-glow">
              <div className="w-full h-full rounded-full bg-card flex items-center justify-center overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <span className="text-6xl md:text-7xl font-bold text-gradient">I</span>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-2 -right-2 p-2 rounded-full bg-accent text-accent-foreground animate-wiggle">
              <Sparkles className="w-5 h-5" />
            </div>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-4 animate-slide-up opacity-0 stagger-1">
            Hey, I'm{" "}
            <span className="text-gradient">Ishan Gupta</span>
          </h1>

          {/* Tagline */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 animate-slide-up opacity-0 stagger-2 max-w-2xl">
            A creative <span className="text-primary font-semibold">fast learner</span> who loves{" "}
            <span className="text-accent font-semibold">music</span>, technology, and making everyone smile! 🎸✨
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center animate-slide-up opacity-0 stagger-3">
            <a
              href="#about"
              className="px-8 py-4 rounded-xl bg-gradient-primary text-primary-foreground font-semibold hover-lift hover:opacity-90 transition-all"
            >
              Get to Know Me
            </a>
            <a
              href="#contact"
              className="px-8 py-4 rounded-xl glass font-semibold hover-lift border border-primary/20 hover:border-primary/40 transition-all"
            >
              Say Hello! 👋
            </a>
          </div>

          {/* Scroll indicator */}
          <a
            href="#about"
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors animate-slide-up opacity-0 stagger-5"
          >
            <span className="text-sm font-medium">Scroll to explore</span>
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
