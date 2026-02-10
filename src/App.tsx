import { useEffect, useRef, useState } from 'react';
import { 
  Github, 
  Linkedin, 
  ExternalLink, 
  ChevronDown, 
  Menu, 
  X,
  Code2,
  Globe,
  MessageSquare,
  Phone,
  UtensilsCrossed,
  HardHat,
  GraduationCap,
  Zap
} from 'lucide-react';

// Navigation Component
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#skills', label: 'Skills' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#0a0a0a]/90 backdrop-blur-md border-b border-[#222222]' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="text-white font-bold text-xl tracking-tight">
          <span className="font-mono">FM</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[#888888] hover:text-white text-sm font-medium transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Social Icons - Desktop */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://github.com/fadi-bot"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#888888] hover:text-white transition-colors duration-200"
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com/in/fahadmanshad"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#888888] hover:text-white transition-colors duration-200"
          >
            <Linkedin size={20} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#222222]">
          <div className="px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[#888888] hover:text-white text-base font-medium transition-colors duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="flex items-center gap-4 pt-4 border-t border-[#222222]">
              <a
                href="https://github.com/fadi-bot"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#888888] hover:text-white transition-colors duration-200"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com/in/fahadmanshad"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#888888] hover:text-white transition-colors duration-200"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

// Hero Section
function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-6 pt-16 pb-12 bg-[#0a0a0a]">
      <div className="max-w-4xl mx-auto text-center">
        {/* Eyebrow */}
        <p className="font-mono text-xs text-[#666666] uppercase tracking-widest mb-6 animate-fade-in-up">
          Full-Stack Developer
        </p>
        
        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight tracking-tight mb-6 animate-fade-in-up animation-delay-100">
          Building Scalable AI Solutions &{' '}
          <span className="text-gradient">High-Performance Web Apps.</span>
        </h1>
        
        {/* Subheadline */}
        <p className="text-lg md:text-xl text-[#a0a0a0] max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up animation-delay-200">
          Hi, I'm Fahad Manshad. A Full Stack Developer based in Islamabad, 
          merging technical expertise with creative solutions.
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-300">
          <a href="#projects" className="btn-primary inline-flex items-center justify-center gap-2">
            View Projects
            <ChevronDown size={18} />
          </a>
          <a 
            href="mailto:fahadmanshad2@gmail.com" 
            className="btn-secondary inline-flex items-center justify-center gap-2"
          >
            Contact Me
          </a>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in-up animation-delay-500">
        <div className="animate-bounce-subtle">
          <ChevronDown size={24} className="text-[#444444]" />
        </div>
      </div>
    </section>
  );
}

// About Me Section
function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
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
    <section 
      id="about" 
      ref={sectionRef}
      className="section-padding bg-[#0a0a0a]"
    >
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column - Title */}
          <div className={`lg:col-span-4 transition-all duration-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              About Me
            </h2>
            <div className="flex items-center gap-2 text-[#666666]">
              <GraduationCap size={18} />
              <span className="font-mono text-sm">Foundation University</span>
            </div>
          </div>
          
          {/* Right Column - Content */}
          <div className={`lg:col-span-8 transition-all duration-600 delay-100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <div className="bg-[#111111] border border-[#222222] rounded-xl p-8">
              <p className="text-[#a0a0a0] leading-relaxed text-lg mb-6">
                I am a <span className="text-white font-medium">Computer Science student</span> at Foundation University 
                and a passionate developer. My journey involves bridging the gap between complex backend logic 
                and sleek frontend design.
              </p>
              <p className="text-[#a0a0a0] leading-relaxed mb-6">
                I specialize in the <span className="text-white font-medium">React ecosystem (Next.js)</span> and 
                <span className="text-white font-medium"> Cloudflare deployments</span>, but I also have hands-on 
                experience managing dynamic CMS environments.
              </p>
              <p className="text-[#a0a0a0] leading-relaxed">
                Whether it's building AI agents or optimizing business websites, I focus on 
                <span className="text-white font-medium"> speed, scalability, and user experience</span>.
              </p>
              
              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-[#222222]">
                <div>
                  <div className="flex items-center gap-2 text-[#666666] mb-2">
                    <Code2 size={16} />
                    <span className="font-mono text-xs uppercase">Focus</span>
                  </div>
                  <p className="text-white font-medium">Full-Stack</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-[#666666] mb-2">
                    <Zap size={16} />
                    <span className="font-mono text-xs uppercase">Stack</span>
                  </div>
                  <p className="text-white font-medium">Next.js</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-[#666666] mb-2">
                    <Globe size={16} />
                    <span className="font-mono text-xs uppercase">Deploy</span>
                  </div>
                  <p className="text-white font-medium">Cloudflare</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Experience Section
function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const experiences = [
    {
      id: 1,
      role: 'WordPress Developer',
      company: 'Startup Business Bureau',
      duration: 'Jan 2026 - Present',
      isCurrent: true,
      description: [
        'Developing and maintaining dynamic WordPress websites for business clients, ensuring high availability and security.',
        'Customizing themes using Elementor Pro and custom CSS/PHP to meet specific brand guidelines.',
        'Optimizing website performance (Core Web Vitals), managing database migrations, and implementing SEO best practices.',
      ],
    },
    {
      id: 2,
      role: 'Junior Solution Engineer',
      company: 'Sectem Technologies',
      duration: 'Aug 2025 - Oct 2025',
      isCurrent: false,
      description: [
        'Built AI-powered web apps using Next.js and Cloudflare. Automated workflows to boost deployment performance.',
      ],
    },
  ];

  return (
    <section 
      id="experience" 
      ref={sectionRef}
      className="section-padding bg-[#111111]"
    >
      <div className="container-max">
        <h2 className={`text-3xl md:text-4xl font-bold text-white mb-12 transition-all duration-600 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          Experience
        </h2>
        
        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-4 top-0 bottom-0 w-px bg-[#333333]" />
          
          {/* Experience Items */}
          {experiences.map((exp, index) => (
            <div 
              key={exp.id}
              className={`relative pl-8 md:pl-12 pb-8 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${(index + 1) * 100}ms` }}
            >
              {/* Timeline Dot */}
              <div className={`absolute left-0 md:left-4 top-2 -translate-x-1/2 w-3 h-3 rounded-full ${
                exp.isCurrent 
                  ? 'bg-white animate-pulse-subtle ring-4 ring-white/20' 
                  : 'bg-[#555555]'
              }`} />
              
              {/* Content */}
              <div className={`bg-[#1a1a1a] border rounded-xl p-6 card-hover ${
                exp.isCurrent 
                  ? 'border-white/30' 
                  : 'border-[#222222]'
              }`}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div>
                      <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                        {exp.role}
                        {exp.isCurrent && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-mono bg-white/10 text-white border border-white/20">
                            Current
                          </span>
                        )}
                      </h3>
                      <p className="text-[#888888]">{exp.company}</p>
                    </div>
                  </div>
                  <span className="font-mono text-sm text-[#666666] mt-2 md:mt-0">
                    {exp.duration}
                  </span>
                </div>
                <ul className="space-y-2">
                  {exp.description.map((item, i) => (
                    <li key={i} className="text-[#a0a0a0] leading-relaxed flex items-start gap-3">
                      <span className="text-[#444444] mt-2">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Projects Section
function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      id: 1,
      title: 'Callerly.ai',
      type: 'AI Voice Agent',
      description: 'Simulated AI-driven phone conversations with real-time interaction.',
      tech: ['Next.js', 'OpenAI API'],
      link: '#',
      icon: Phone,
      featured: true,
    },
    {
      id: 2,
      title: 'Gemini Chat Agent',
      type: 'AI Chatbot',
      description: 'Cloudflare Workers powered AI chat interface.',
      tech: ['Cloudflare Workers', 'AI'],
      link: 'https://gemini-agent.fahad600969.workers.dev',
      icon: MessageSquare,
      featured: false,
    },
    {
      id: 3,
      title: 'Nexus Marketing',
      type: 'Agency Landing Page',
      description: 'Modern marketing agency website with sleek design.',
      tech: ['React', 'Tailwind CSS'],
      link: 'https://nexusmarketing.pages.dev/',
      icon: Globe,
      featured: false,
    },
    {
      id: 4,
      title: 'The Culinary Atelier',
      type: 'Restaurant Landing Page',
      description: 'Elegant restaurant website with reservation features.',
      tech: ['Next.js', 'Framer Motion'],
      link: 'https://theculinaryatelier.pages.dev/',
      icon: UtensilsCrossed,
      featured: false,
    },
    {
      id: 5,
      title: 'Construction Hub',
      type: 'Product Landing Page',
      description: 'Industrial hardware store with product showcase.',
      tech: ['React', 'Cloudflare'],
      link: 'https://landingpage-5zq.pages.dev/',
      icon: HardHat,
      featured: false,
    },
  ];

  return (
    <section 
      id="projects" 
      ref={sectionRef}
      className="section-padding bg-[#0a0a0a]"
    >
      <div className="container-max">
        <h2 className={`text-3xl md:text-4xl font-bold text-white mb-12 transition-all duration-600 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          Selected Projects
        </h2>
        
        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <a
                key={project.id}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative bg-[#111111] border border-[#222222] rounded-xl overflow-hidden card-hover transition-all duration-600 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                } ${project.featured ? 'md:col-span-2 lg:col-span-2' : ''}`}
                style={{ transitionDelay: `${(index + 1) * 100}ms` }}
              >
                {/* Project Image Placeholder */}
                <div className={`relative bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] flex items-center justify-center ${
                  project.featured ? 'h-48 md:h-56' : 'h-40'
                }`}>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] to-transparent opacity-60" />
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-16 h-16 rounded-xl bg-[#1a1a1a] border border-[#333333] flex items-center justify-center mb-3 group-hover:border-[#555555] transition-colors duration-300">
                      <Icon size={28} className="text-[#888888] group-hover:text-white transition-colors duration-300" />
                    </div>
                    <span className="font-mono text-xs text-[#666666] uppercase tracking-wider">
                      {project.type}
                    </span>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-semibold text-white group-hover:text-gradient transition-all duration-300">
                      {project.title}
                    </h3>
                    <ExternalLink 
                      size={16} 
                      className="text-[#444444] group-hover:text-white transition-colors duration-300 flex-shrink-0 ml-2" 
                    />
                  </div>
                  <p className="text-sm text-[#888888] mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span 
                        key={tech}
                        className="text-xs font-mono text-[#666666] bg-[#1a1a1a] px-2 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Skills Marquee Section
function SkillsMarquee() {
  const skills = [
    'Next.js',
    'React.js',
    'WordPress',
    'Cloudflare',
    'JavaScript',
    'TypeScript',
    'C++',
    'Java (OOP)',
    'GitHub',
    'n8n AI Automation',
    'Elementor',
  ];

  return (
    <section id="skills" className="py-12 bg-[#111111] border-y border-[#222222] overflow-hidden">
      <div className="animate-marquee flex whitespace-nowrap">
        {/* First set */}
        {[...skills, ...skills].map((skill, index) => (
          <div key={index} className="flex items-center mx-8">
            <span className="text-2xl md:text-3xl font-semibold text-[#333333] hover:text-white transition-colors duration-300 cursor-default">
              {skill}
            </span>
            <span className="ml-8 text-[#444444]">•</span>
          </div>
        ))}
      </div>
    </section>
  );
}

// Footer Section
function Footer() {
  return (
    <footer id="contact" className="section-padding bg-[#0a0a0a] border-t border-[#222222]">
      <div className="container-max">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & Copyright */}
          <div className="flex flex-col md:flex-row items-center gap-4">
            <span className="font-mono text-2xl font-bold text-white">FM</span>
            <span className="text-sm text-[#666666]">
              © 2026 Fahad Manshad. Built on Cloudflare.
            </span>
          </div>
          
          {/* Social Links */}
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/fadi-bot"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[#888888] hover:text-white transition-colors duration-200 group"
            >
              <Github size={20} className="group-hover:scale-110 transition-transform duration-200" />
              <span className="text-sm">GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/fahadmanshad"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[#888888] hover:text-white transition-colors duration-200 group"
            >
              <Linkedin size={20} className="group-hover:scale-110 transition-transform duration-200" />
              <span className="text-sm">LinkedIn</span>
            </a>
            <a
              href="mailto:fahadmanshad2@gmail.com"
              className="flex items-center gap-2 text-[#888888] hover:text-white transition-colors duration-200 group"
            >
              <Code2 size={20} className="group-hover:scale-110 transition-transform duration-200" />
              <span className="text-sm">Email</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Main App Component
function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <SkillsMarquee />
      </main>
      <Footer />
    </div>
  );
}

export default App;
