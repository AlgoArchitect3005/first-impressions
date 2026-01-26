import { Mail, Send, Sparkles, Heart } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 relative bg-secondary/30">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute top-10 left-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl animate-float" />
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-accent/10 rounded-full blur-2xl animate-float" style={{ animationDelay: "1.5s" }} />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent font-medium text-sm mb-4">
            Get In Touch
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Let's <span className="text-gradient-accent">Connect!</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Have a question or just want to say hi? I'd love to hear from you! 💬
          </p>
        </div>

        {/* Contact card */}
        <div className="max-w-2xl mx-auto">
          <div className="p-8 md:p-12 rounded-3xl bg-card card-shadow border border-border/50 text-center hover-lift">
            {/* Email icon */}
            <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-accent flex items-center justify-center mb-8 animate-pulse-glow">
              <Mail className="w-10 h-10 text-accent-foreground" />
            </div>

            {/* Email */}
            <p className="text-muted-foreground mb-2">Send me an email at</p>
            <a
              href="mailto:ishanguptajbp@gmail.com"
              className="inline-flex items-center gap-3 text-xl md:text-2xl font-bold text-gradient hover:opacity-80 transition-opacity group"
            >
              ishanguptajbp@gmail.com
              <Send className="w-5 h-5 text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>

            {/* Fun message */}
            <div className="mt-8 pt-8 border-t border-border">
              <p className="text-muted-foreground flex items-center justify-center gap-2 flex-wrap">
                <Sparkles className="w-5 h-5 text-primary" />
                I promise I'll reply with a smile!
                <Sparkles className="w-5 h-5 text-accent" />
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-muted-foreground">
          <p className="flex items-center justify-center gap-2">
            Made with <Heart className="w-4 h-4 text-accent fill-accent animate-pulse" /> by Ishan Gupta
          </p>
          <p className="mt-2 text-sm">© 2024 All Rights Reserved</p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
