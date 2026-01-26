import { useEffect, useRef, useState } from "react";
import { FileText, Presentation, Database, Code, FileCode, Terminal } from "lucide-react";

const skills = [
  { name: "MS Word", level: 85, icon: FileText, color: "from-blue-500 to-blue-600" },
  { name: "PowerPoint", level: 80, icon: Presentation, color: "from-orange-500 to-red-500" },
  { name: "OpenOffice", level: 75, icon: FileCode, color: "from-teal-500 to-cyan-500" },
  { name: "OpenOffice Base", level: 70, icon: Database, color: "from-purple-500 to-pink-500" },
  { name: "HTML", level: 65, icon: Code, color: "from-orange-400 to-orange-600" },
  { name: "VS Code", level: 70, icon: Terminal, color: "from-blue-400 to-blue-600" },
];

const SkillsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="py-24 relative bg-secondary/30">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent font-medium text-sm mb-4">
            My Skills
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            What I <span className="text-gradient-accent">Can Do</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            From office tools to coding basics, I'm constantly learning and improving! 📚💻
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className={`group p-6 rounded-2xl bg-card card-shadow hover-lift border border-border/50 transition-all ${
                isVisible ? "animate-slide-up opacity-0" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${skill.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <skill.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg">{skill.name}</h3>
                  <span className="text-muted-foreground text-sm">{skill.level}%</span>
                </div>
              </div>
              
              {/* Progress bar */}
              <div className="h-3 bg-secondary rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                  style={{
                    width: isVisible ? `${skill.level}%` : '0%',
                    transitionDelay: `${index * 0.1}s`
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Learning note */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground inline-flex items-center gap-2">
            <span className="animate-pulse">🌟</span>
            Always learning something new!
            <span className="animate-pulse">🌟</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
