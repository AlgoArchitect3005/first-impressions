import { GraduationCap, MapPin, BookOpen, Trophy } from "lucide-react";

const EducationSection = () => {
  return (
    <section id="education" className="py-24 relative">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-xl h-64 bg-gradient-to-t from-primary/5 to-transparent rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
            Education
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            My <span className="text-gradient">Learning Journey</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Building strong foundations for a bright future! 📖
          </p>
        </div>

        {/* Education card */}
        <div className="max-w-3xl mx-auto">
          <div className="relative group">
            {/* Main card */}
            <div className="p-8 md:p-10 rounded-3xl bg-card card-shadow border border-border/50 hover:border-primary/30 transition-all hover-lift">
              {/* Icon header */}
              <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-8">
                <div className="w-20 h-20 rounded-2xl bg-gradient-primary flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <GraduationCap className="w-10 h-10 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2">Class 10 (CBSE)</h3>
                  <p className="text-xl text-muted-foreground">Currently Studying</p>
                </div>
              </div>

              {/* School info */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-lg">
                  <BookOpen className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="font-medium">St. Augustine Senior Secondary School</span>
                </div>
                <div className="flex items-center gap-3 text-lg text-muted-foreground">
                  <MapPin className="w-5 h-5 text-accent flex-shrink-0" />
                  <span>Jabalpur, Madhya Pradesh, India</span>
                </div>
              </div>

              {/* Achievement badge */}
              <div className="mt-8 pt-6 border-t border-border">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-accent/10">
                  <Trophy className="w-8 h-8 text-accent" />
                  <div>
                    <p className="font-bold text-accent">Vice Captain - Red House</p>
                    <p className="text-sm text-muted-foreground">School Leadership Position</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/10 rounded-full blur-2xl group-hover:bg-accent/20 transition-colors" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
