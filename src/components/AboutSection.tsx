import { Music, Award, Smile, Zap, Guitar, Piano } from "lucide-react";

const facts = [
  {
    icon: Zap,
    title: "Quick Learner",
    description: "I pick up new skills super fast! Give me something new, and I'll master it in no time. 🚀",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Guitar,
    title: "Guitar Player",
    description: "Strumming chords and creating melodies - guitar is my jam! 🎸",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: Piano,
    title: "Piano Enthusiast",
    description: "From classical to pop, I love expressing myself through piano keys. 🎹",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Award,
    title: "Vice Captain",
    description: "Proud Vice Captain of Red House! Leading with energy and team spirit. 🏆",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: Smile,
    title: "Fun-Loving",
    description: "Life's too short to be boring! I believe in spreading joy and laughter. 😄",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Music,
    title: "Creative Soul",
    description: "Whether it's music or tech, creativity flows through everything I do! ✨",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
            About Me
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Who is <span className="text-gradient">Ishan</span>?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A 15-year-old student from Jabalpur who's passionate about music, tech, and making everyone around him happy!
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facts.map((fact, index) => (
            <div
              key={fact.title}
              className={`group p-6 rounded-2xl bg-card card-shadow hover-lift border border-border/50 hover:border-primary/30 transition-all ${
                index === 0 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className={`w-14 h-14 rounded-xl ${fact.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <fact.icon className={`w-7 h-7 ${fact.color}`} />
              </div>
              <h3 className="text-xl font-bold mb-2">{fact.title}</h3>
              <p className="text-muted-foreground">{fact.description}</p>
            </div>
          ))}
        </div>

        {/* Fun quote */}
        <div className="mt-16 text-center">
          <blockquote className="text-2xl md:text-3xl font-medium italic text-muted-foreground">
            "I believe in keeping everyone smiling – because{" "}
            <span className="text-gradient not-italic font-bold">laughter is the best medicine!</span>"
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
