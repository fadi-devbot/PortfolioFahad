import { useEffect, useRef, useState } from 'react';
import {
  Github,
  Linkedin,
  ExternalLink,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react';

// Scroll reveal hook
function useScrollReveal(threshold = 0.1) {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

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
    { href: '#education', label: 'Education' },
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
        <a href="#" className="text-white font-bold text-xl tracking-tight" aria-label="Fahad Manshad Home">
          FM
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-7">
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
            aria-label="GitHub"
            className="text-[#888888] hover:text-white transition-colors duration-200"
          >
            <Github size={19} />
          </a>
          <a
            href="https://linkedin.com/in/fahadmanshad"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-[#888888] hover:text-white transition-colors duration-200"
          >
            <Linkedin size={19} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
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
                aria-label="GitHub"
                className="text-[#888888] hover:text-white transition-colors duration-200"
              >
                <Github size={19} />
              </a>
              <a
                href="https://linkedin.com/in/fahadmanshad"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-[#888888] hover:text-white transition-colors duration-200"
              >
                <Linkedin size={19} />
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
    <section className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-16 pb-12 bg-[#0a0a0a]">
      <div className="max-w-4xl mx-auto text-center">
        {/* Eyebrow */}
        <p className="text-xs font-medium text-[#777777] uppercase tracking-widest mb-5 animate-fade-in-up">
          Software Engineer / Full Stack Developer
        </p>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight tracking-tight mb-6 animate-fade-in-up animation-delay-100">
          Building Production Web Apps &amp;{' '}
          <span className="text-gradient">Conversion-Focused Interfaces.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-[#a0a0a0] max-w-2xl mx-auto mb-5 leading-relaxed animate-fade-in-up animation-delay-200">
          Hi, I&apos;m <span className="text-white font-medium">Fahad Manshad</span> — a Full-Stack Software Engineer
          experienced with React, Next.js, TypeScript, Node.js, and Python, combining clean UI/UX design with technical SEO.
        </p>

        {/* Location */}
        <p className="text-sm text-[#777777] mb-10 animate-fade-in-up animation-delay-200">
          Islamabad, Pakistan &middot; Open to Remote
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-300">
          <a href="#projects" className="btn-primary inline-flex items-center justify-center gap-2">
            View Projects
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
        <a href="#about" aria-label="Scroll to About section" className="block animate-bounce-subtle">
          <ChevronDown size={22} className="text-[#444444] hover:text-[#888888] transition-colors" />
        </a>
      </div>
    </section>
  );
}

// About Me Section
function About() {
  const { ref, isVisible } = useScrollReveal(0.15);

  const strengths = [
    {
      title: 'End-to-End Ownership',
      description: 'Takes products from idea and design through development, launch, and SEO.',
    },
    {
      title: 'Clear Client Communication',
      description: 'Requirement gathering and collaboration with international clients in remote settings.',
    },
    {
      title: 'Design-Minded Engineering',
      description: 'Builds interfaces that are both visually polished and technically sound.',
    },
    {
      title: 'Fast Learner Who Ships',
      description: 'Comfortable picking up new frameworks and delivering in short release cycles.',
    },
  ];

  return (
    <section id="about" ref={ref} className="section-padding bg-[#0a0a0a]">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column - Title */}
          <div
            className={`lg:col-span-4 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">About Me</h2>
            <p className="text-sm text-[#777777]">Foundation University Islamabad</p>
            <p className="text-sm text-[#666666] mt-1">Islamabad, Pakistan</p>
          </div>

          {/* Right Column - Content */}
          <div
            className={`lg:col-span-8 space-y-6 transition-all duration-600 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="bg-[#111111] border border-[#222222] rounded-xl p-8">
              <p className="text-[#a0a0a0] leading-relaxed text-lg mb-5">
                I&apos;m a <span className="text-white font-medium">full-stack Software Engineer</span> with
                hands-on experience designing, building, and shipping production web applications. I work across{' '}
                <span className="text-white font-medium">React, Next.js, TypeScript, Node.js, and Python</span>{' '}
                with a strong focus on UI/UX design and technical SEO.
              </p>
              <p className="text-[#a0a0a0] leading-relaxed">
                Previously worked as a <span className="text-white font-medium">Junior Solution Engineer at Sectem Technologies</span>{' '}
                and delivered multiple live client websites end-to-end from requirements. Currently open to
                remote full-stack, frontend, and engineering roles.
              </p>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8 pt-8 border-t border-[#222222]">
                <div>
                  <p className="text-xs font-medium text-[#666666] uppercase tracking-wider mb-1.5">Role</p>
                  <p className="text-white font-medium">Full-Stack Engineer</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-[#666666] uppercase tracking-wider mb-1.5">Core Stack</p>
                  <p className="text-white font-medium">React &amp; Next.js</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-[#666666] uppercase tracking-wider mb-1.5">Focus</p>
                  <p className="text-white font-medium">UI/UX &amp; Technical SEO</p>
                </div>
              </div>
            </div>

            {/* Core Strengths */}
            <div>
              <h3 className="text-xs font-medium uppercase tracking-widest text-[#666666] mb-4">
                Core Strengths
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {strengths.map((item) => (
                  <div
                    key={item.title}
                    className="bg-[#111111] border border-[#222222] rounded-xl p-5 card-hover"
                  >
                    <h4 className="text-sm font-semibold text-white mb-1.5">{item.title}</h4>
                    <p className="text-sm text-[#888888] leading-relaxed">{item.description}</p>
                  </div>
                ))}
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
  const { ref, isVisible } = useScrollReveal(0.1);

  const experiences = [
    {
      id: 1,
      role: 'Freelance Web Developer and UI/UX Designer',
      company: 'Self-employed, Remote — Client projects for US-based businesses',
      duration: '2025 – Present',
      isCurrent: true,
      description: [
        'Design and develop conversion-focused websites for US-based small businesses and agencies, owning discovery, UX strategy, visual design, development, and launch.',
        'Build SEO-ready websites with dedicated service and location landing pages, optimized WebP imagery, lead capture forms, and analytics tracking.',
      ],
    },
    {
      id: 2,
      role: 'Junior Solution Engineer',
      company: 'Sectem Technologies, Islamabad',
      duration: 'Feb 2026 – Nov 2026',
      isCurrent: false,
      description: [
        'Built, tested, and shipped production features with the engineering team on a weekly release cycle, maintaining clean and scalable code.',
        'Developed the company website (sectem.com) along with product landing pages for ToolCRM, Callerly.ai, Contlify, and SeeItOnYou, as well as industry pages and client case studies.',
        'Collaborated with product and design stakeholders to translate business requirements into responsive interfaces and scalable features.',
        'Used Git and GitHub for version control and collaborative team workflows.',
      ],
    },
    {
      id: 3,
      role: 'Software Engineering Trainee (Bootcamp)',
      company: 'Sectem Technologies, Islamabad',
      duration: 'Nov 2025 – Feb 2026',
      isCurrent: false,
      description: [
        'Completed an intensive, hands-on engineering bootcamp covering modern web development practices, agile teamwork, and shipping production-ready code.',
        'Joined the engineering team as a Part-time Solution Engineer on completion.',
      ],
    },
  ];

  return (
    <section id="experience" ref={ref} className="section-padding bg-[#111111]">
      <div className="container-max">
        <h2
          className={`text-3xl md:text-4xl font-bold text-white mb-12 transition-all duration-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          Work Experience
        </h2>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-4 top-0 bottom-0 w-px bg-[#333333]" />

          {/* Experience Items */}
          {experiences.map((exp, index) => (
            <div
              key={exp.id}
              className={`relative pl-8 md:pl-12 pb-8 last:pb-0 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${(index + 1) * 100}ms` }}
            >
              {/* Timeline Dot */}
              <div
                className={`absolute left-0 md:left-4 top-7 -translate-x-1/2 w-2.5 h-2.5 rounded-full ${
                  exp.isCurrent ? 'bg-white' : 'bg-[#555555]'
                }`}
              />

              {/* Content */}
              <div
                className={`bg-[#1a1a1a] border rounded-xl p-6 card-hover ${
                  exp.isCurrent ? 'border-white/25' : 'border-[#222222]'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white flex flex-wrap items-center gap-2.5">
                      {exp.role}
                      {exp.isCurrent && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-white/10 text-white border border-white/20">
                          Current
                        </span>
                      )}
                    </h3>
                    <p className="text-[#888888] mt-1">{exp.company}</p>
                  </div>
                  <span className="text-sm text-[#777777] whitespace-nowrap">
                    {exp.duration}
                  </span>
                </div>
                <ul className="space-y-2">
                  {exp.description.map((item, i) => (
                    <li key={i} className="text-[#a0a0a0] leading-relaxed flex items-start gap-3">
                      <span className="text-[#555555] mt-0.5 flex-shrink-0">-</span>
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
  const { ref, isVisible } = useScrollReveal(0.05);

  const sectemCompanyWebsites = [
    {
      id: 1,
      title: 'Interstate Electrical Contractors',
      label: 'Company Website / Live',
      subtitle: 'Website Design, UI/UX, Web Development, Local SEO',
      domain: 'glendoraelectrician.com',
      link: 'https://glendoraelectrician.com',
      highlights: [
        'Built a multi-page website for a licensed electrical contractor in Glendora, California, with 14 dedicated service pages and city landing pages for Arcadia, Upland, and Diamond Bar.',
        'Designed a conversion-first experience with click-to-call actions, a free estimate lead form, license verification, and Google and Trustpilot review sections to build trust.',
        'Added a blog, project gallery, and FAQ section to support local search rankings.',
      ],
      tech: ['Next.js', 'UI/UX', 'Local SEO', 'Conversion Design'],
    },
    {
      id: 2,
      title: 'Xpertixe',
      label: 'Company Website / Live',
      subtitle: 'UX Strategy, Website Design, UI Design, Web Development',
      domain: 'xpertixe.com',
      link: 'https://xpertixe.com',
      highlights: [
        'Repositioned a US-based growth marketing agency website around measurable revenue outcomes, restructuring its information architecture and messaging.',
        'Built a scalable page system with 12 service pages, industry pages, and location landing pages across multiple US states, plus case studies and a blog.',
      ],
      tech: ['Next.js', 'UX Strategy', 'UI Design', 'Scalable Architecture'],
    },
  ];

  const clientWebsites = [
    {
      id: 1,
      title: 'Rajgan Transport',
      label: 'Client Website / Live',
      subtitle: 'Web Development, Service Website, SEO Structure',
      domain: 'rajgantransport.com',
      link: 'https://rajgantransport.com/',
      highlights: [
        'Developed a Next.js website for a 24/7 crane and heavy transport rental company based in Al Quoz 4, Dubai.',
        'Structured dedicated service coverage for 25T–250T mobile cranes, 3T–50T Hiab boom trucks, 14m–43m manlifts, and UAE/GCC trailers.',
      ],
      tech: ['Next.js', 'Responsive Design', 'Technical SEO'],
    },
  ];

  const sectemProducts = [
    {
      title: 'sectem.com',
      type: 'Company Website',
      description: 'Core company site with industry pages and client case studies.',
    },
    {
      title: 'ToolCRM',
      type: 'Product Landing Page',
      description: 'Product marketing and feature landing page built at Sectem Technologies.',
    },
    {
      title: 'Callerly.ai',
      type: 'Product Landing Page',
      description: 'AI product landing page delivered as part of the weekly release cycle.',
    },
    {
      title: 'Contlify',
      type: 'Product Landing Page',
      description: 'Product landing page built with responsive interfaces and clean code.',
    },
    {
      title: 'SeeItOnYou',
      type: 'Product Landing Page',
      description: 'Product landing page developed in collaboration with product and design.',
    },
  ];

  const wordpressSites = [
    {
      title: 'Nayyab Interior',
      label: 'WordPress Website / Live',
      domain: 'nayyabinterior.com',
      link: 'https://nayyabinterior.com/',
      description:
        'Furniture and interior e-commerce website featuring bedroom, dining, living room, and wardrobe categories with search, wishlist, compare, and cart functionality.',
      tech: ['WordPress', 'WooCommerce', 'E-commerce'],
    },
    {
      title: 'Sikka Paints',
      label: 'WordPress Website / Live',
      domain: 'sikkapaints.com',
      link: 'https://sikkapaints.com/',
      description:
        'Paint store and product catalog featuring interior, exterior, metal, and wooden surface coatings, brand collections, wishlist, and a paint visualizer.',
      tech: ['WordPress', 'WooCommerce', 'E-commerce'],
    },
  ];

  const freelanceProjects = [
    {
      title: 'Callerly.ai',
      type: 'AI Voice Agent',
      description: 'Simulated AI-driven phone conversations with real-time interaction.',
      tech: ['Next.js', 'OpenAI API'],
      link: 'https://callerly.ai',
    },
    {
      title: 'Gemini Chat Agent',
      type: 'AI Chatbot',
      description: 'Cloudflare Workers powered AI chat interface.',
      tech: ['Cloudflare Workers', 'AI'],
      link: 'https://gemini-agent.fahad600969.workers.dev',
    },
    {
      title: 'Nexus Marketing',
      type: 'Agency Landing Page',
      description: 'Modern marketing agency website with sleek design.',
      tech: ['React', 'Tailwind CSS'],
      link: 'https://nexusmarketing.pages.dev/',
    },
    {
      title: 'The Culinary Atelier',
      type: 'Restaurant Landing Page',
      description: 'Elegant restaurant website with reservation features.',
      tech: ['Next.js', 'Framer Motion'],
      link: 'https://theculinaryatelier.pages.dev/',
    },
    {
      title: 'Construction Hub',
      type: 'Product Landing Page',
      description: 'Industrial hardware store with product showcase.',
      tech: ['React', 'Cloudflare'],
      link: 'https://landingpage-5zq.pages.dev/',
    },
    {
      title: 'Chat Agent',
      type: 'AI Chat Interface',
      description: 'A lightweight vanilla AI chat interface with streaming responses.',
      tech: ['JavaScript', 'Cloudflare Pages'],
      link: 'https://vanilla-chat-demo-tmpl-2jz.pages.dev/',
    },
  ];

  return (
    <section id="projects" ref={ref} className="section-padding bg-[#0a0a0a]">
      <div className="container-max">
        <div
          className={`mb-12 transition-all duration-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Projects</h2>
          <p className="text-[#888888] max-w-2xl">
            Company websites, WordPress builds, and freelance projects shipped end-to-end.
          </p>
        </div>

        {/* Company Websites (Sectem Technologies) */}
        <div className="mb-14">
          <h3 className="text-xs font-medium uppercase tracking-widest text-[#666666] mb-5">
            Company Websites
          </h3>
          <div className="bg-[#111111] border border-[#222222] rounded-xl p-6 md:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
              <div>
                <span className="text-xs font-medium text-[#666666] uppercase tracking-wider">
                  Sectem Technologies
                </span>
                <h4 className="text-lg font-semibold text-white mt-1">
                  Company Websites &amp; Product Landing Pages
                </h4>
              </div>
              <a
                href="https://sectem.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#a0a0a0] hover:text-white transition-colors"
              >
                sectem.com
                <ExternalLink size={14} />
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
              {sectemCompanyWebsites.map((project, index) => (
                <div
                  key={project.id}
                  className={`group flex flex-col bg-[#161616] border border-[#242424] rounded-xl overflow-hidden card-hover transition-all duration-600 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${(index + 1) * 75}ms` }}
                >
                  <div className="bg-[#1a1a1a] px-6 py-5 border-b border-[#242424] flex items-start justify-between gap-4">
                    <div>
                      <span className="text-xs font-medium text-[#777777] uppercase tracking-wider block mb-1.5">
                        {project.label}
                      </span>
                      <h5 className="text-lg font-semibold text-white">{project.title}</h5>
                    </div>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.title}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#a0a0a0] hover:text-white bg-[#111111] border border-[#2a2a2a] hover:border-[#444444] px-3 py-1.5 rounded-lg transition-colors flex-shrink-0"
                    >
                      Live
                      <ExternalLink size={13} />
                    </a>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-sm text-[#888888] mb-1">{project.subtitle}</p>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-[#a0a0a0] hover:text-white transition-colors mb-4 inline-block w-fit"
                    >
                      {project.domain}
                    </a>

                    <ul className="space-y-2 mb-5 flex-1">
                      {project.highlights.map((bullet, i) => (
                        <li key={i} className="text-sm text-[#a0a0a0] leading-relaxed flex items-start gap-2.5">
                          <span className="text-[#555555] flex-shrink-0">-</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-4 border-t border-[#222222]">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-medium text-[#a0a0a0] bg-[#111111] border border-[#282828] px-2.5 py-1 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {sectemProducts.map((item) => (
                <div
                  key={item.title}
                  className="bg-[#161616] border border-[#242424] rounded-lg p-4 hover:border-[#3a3a3a] transition-colors"
                >
                  <p className="text-sm font-semibold text-white mb-1">{item.title}</p>
                  <p className="text-xs text-[#666666] mb-2">{item.type}</p>
                  <p className="text-xs text-[#888888] leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Client Websites */}
        <div className="mb-14">
          <h3 className="text-xs font-medium uppercase tracking-widest text-[#666666] mb-5">
            Client Websites
          </h3>
          <div className="grid grid-cols-1 gap-6">
            {clientWebsites.map((project) => (
              <div
                key={project.id}
                className="group flex flex-col bg-[#111111] border border-[#222222] rounded-xl overflow-hidden card-hover"
              >
                <div className="bg-[#151515] px-6 py-6 border-b border-[#222222] flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-medium text-[#777777] uppercase tracking-wider block mb-1.5">
                      {project.label}
                    </span>
                    <h4 className="text-xl font-semibold text-white">{project.title}</h4>
                  </div>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.title}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#a0a0a0] hover:text-white bg-[#111111] border border-[#2a2a2a] hover:border-[#444444] px-3 py-1.5 rounded-lg transition-colors flex-shrink-0"
                  >
                    Live
                    <ExternalLink size={13} />
                  </a>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <p className="text-sm text-[#888888] mb-1">{project.subtitle}</p>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-[#a0a0a0] hover:text-white transition-colors mb-5 inline-block w-fit"
                  >
                    {project.domain}
                  </a>

                  <ul className="space-y-2.5 mb-6 flex-1">
                    {project.highlights.map((bullet, i) => (
                      <li key={i} className="text-sm text-[#a0a0a0] leading-relaxed flex items-start gap-2.5">
                        <span className="text-[#555555] flex-shrink-0">-</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-[#1e1e1e]">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium text-[#a0a0a0] bg-[#1a1a1a] border border-[#262626] px-2.5 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* WordPress Websites */}
        <div className="mb-14">
          <h3 className="text-xs font-medium uppercase tracking-widest text-[#666666] mb-5">
            WordPress Websites
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {wordpressSites.map((site) => (
              <div
                key={site.title}
                className="group flex flex-col bg-[#111111] border border-[#222222] rounded-xl overflow-hidden card-hover"
              >
                <div className="bg-[#151515] px-6 py-5 border-b border-[#222222] flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-medium text-[#777777] uppercase tracking-wider block mb-1">
                      {site.label}
                    </span>
                    <h4 className="text-lg font-semibold text-white">{site.title}</h4>
                  </div>
                  <a
                    href={site.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${site.title}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#a0a0a0] hover:text-white bg-[#111111] border border-[#2a2a2a] hover:border-[#444444] px-3 py-1.5 rounded-lg transition-colors flex-shrink-0"
                  >
                    Live
                    <ExternalLink size={13} />
                  </a>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <a
                    href={site.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-[#a0a0a0] hover:text-white transition-colors mb-3 inline-block w-fit"
                  >
                    {site.domain}
                  </a>
                  <p className="text-sm text-[#999999] leading-relaxed mb-5 flex-1">
                    {site.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-[#1e1e1e]">
                    {site.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium text-[#a0a0a0] bg-[#1a1a1a] border border-[#262626] px-2.5 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Freelance Projects (smaller cards) */}
        <div>
          <h3 className="text-xs font-medium uppercase tracking-widest text-[#666666] mb-5">
            Freelance &amp; Personal Projects
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {freelanceProjects.map((project) => (
              <a
                key={project.title}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col bg-[#111111] border border-[#222222] rounded-xl p-5 card-hover"
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h4 className="text-base font-semibold text-white group-hover:text-gradient transition-all">
                    {project.title}
                  </h4>
                  <ExternalLink
                    size={14}
                    className="text-[#555555] group-hover:text-white transition-colors flex-shrink-0 mt-1"
                  />
                </div>
                <span className="text-xs font-medium text-[#666666] uppercase tracking-wider mb-2.5">
                  {project.type}
                </span>
                <p className="text-sm text-[#888888] leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-medium text-[#777777] bg-[#1a1a1a] px-2 py-0.5 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Skills Section
function Skills() {
  const { ref, isVisible } = useScrollReveal(0.1);

  const marqueeSkills = [
    'JavaScript',
    'TypeScript',
    'Python',
    'React',
    'Next.js',
    'Tailwind CSS',
    'Node.js',
    'REST APIs',
    'PostgreSQL',
    'MongoDB',
    'Local SEO',
    'SaaS Development',
    'AI & Automation',
  ];

  const categories = [
    {
      title: 'Languages',
      items: ['JavaScript', 'TypeScript', 'Python', 'HTML5', 'CSS3', 'SQL'],
    },
    {
      title: 'Frontend',
      items: ['React', 'Next.js', 'Tailwind CSS', 'Responsive Web Design'],
    },
    {
      title: 'Backend',
      items: ['Node.js', 'REST APIs'],
    },
    {
      title: 'Databases',
      items: ['PostgreSQL', 'MongoDB'],
    },
    {
      title: 'Tools & Platforms',
      items: ['Git', 'GitHub', 'VS Code', 'Vercel'],
    },
    {
      title: 'Other',
      items: ['Local SEO', 'SaaS Development', 'AI and Automation', 'Agile Collaboration'],
    },
  ];

  return (
    <section id="skills" ref={ref} className="bg-[#111111] border-y border-[#222222]">
      {/* Marquee Strip */}
      <div className="py-10 border-b border-[#222222] overflow-hidden">
        <div className="animate-marquee flex whitespace-nowrap">
          {[...marqueeSkills, ...marqueeSkills].map((skill, index) => (
            <div key={index} className="flex items-center mx-7">
              <span className="text-2xl md:text-3xl font-semibold text-[#333333] hover:text-white transition-colors duration-300 cursor-default">
                {skill}
              </span>
              <span className="ml-7 text-[#444444]">/</span>
            </div>
          ))}
        </div>
      </div>

      {/* Categorized Skills Grid */}
      <div className="section-padding">
        <div className="container-max">
          <h2
            className={`text-3xl md:text-4xl font-bold text-white mb-10 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map((cat, index) => (
              <div
                key={cat.title}
                className={`bg-[#1a1a1a] border border-[#222222] rounded-xl p-6 card-hover transition-all duration-600 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${(index + 1) * 75}ms` }}
              >
                <h3 className="text-base font-semibold text-white mb-4">{cat.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs font-medium text-[#a0a0a0] bg-[#111111] border border-[#282828] px-2.5 py-1 rounded"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Education & Languages Section
function Education() {
  const { ref, isVisible } = useScrollReveal(0.15);

  const education = [
    {
      degree: 'Bachelor in Computer Science',
      institution: 'Foundation University Islamabad',
      period: '2024 – 2028 (ongoing)',
    },
    {
      degree: 'Higher Secondary School (ICS)',
      institution: 'Fauji Foundation College for Boys Rawalpindi',
      period: '2021 – 2023',
    },
  ];

  const spokenLanguages = [
    { name: 'English', level: 'Professional' },
    { name: 'Urdu', level: 'Native' },
    { name: 'Arabic', level: 'Conversational' },
  ];

  return (
    <section id="education" ref={ref} className="section-padding bg-[#0a0a0a]">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Education */}
          <div
            className={`lg:col-span-8 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-3xl font-bold text-white mb-6">Education</h2>
            <div className="space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.degree}
                  className="bg-[#111111] border border-[#222222] rounded-xl p-6 card-hover flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-white">{edu.degree}</h3>
                    <p className="text-[#888888] mt-1">{edu.institution}</p>
                  </div>
                  <span className="text-sm text-[#777777] whitespace-nowrap">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Spoken Languages */}
          <div
            className={`lg:col-span-4 transition-all duration-600 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-3xl font-bold text-white mb-6">Languages</h2>
            <div className="bg-[#111111] border border-[#222222] rounded-xl p-6 space-y-4">
              {spokenLanguages.map((lang) => (
                <div
                  key={lang.name}
                  className="flex items-center justify-between pb-3 last:pb-0 border-b last:border-b-0 border-[#222222]"
                >
                  <span className="text-white font-medium">{lang.name}</span>
                  <span className="text-xs font-medium text-[#888888] bg-[#1a1a1a] border border-[#282828] px-2.5 py-1 rounded">
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer Section
function Footer() {
  return (
    <footer id="contact" className="py-16 px-6 bg-[#0a0a0a] border-t border-[#222222]">
      <div className="container-max">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10 pb-10 border-b border-[#1c1c1c]">
          <div className="text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Let&apos;s build something together.
            </h2>
            <p className="text-[#888888]">
              Islamabad, Pakistan &middot; Open to remote full-stack, frontend, and engineering roles.
            </p>
          </div>
          <a
            href="mailto:fahadmanshad2@gmail.com"
            className="btn-primary inline-flex items-center gap-2 whitespace-nowrap"
          >
            fahadmanshad2@gmail.com
          </a>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="flex flex-col md:flex-row items-center gap-4">
            <span className="text-2xl font-bold text-white">FM</span>
            <span className="text-sm text-[#666666]">
              © 2026 Fahad Manshad. Deployed on Cloudflare.
            </span>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a
              href="https://github.com/fadi-bot"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[#888888] hover:text-white transition-colors duration-200"
            >
              <Github size={17} />
              <span className="text-sm">GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/fahadmanshad"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[#888888] hover:text-white transition-colors duration-200"
            >
              <Linkedin size={17} />
              <span className="text-sm">LinkedIn</span>
            </a>
            <a
              href="mailto:fahadmanshad2@gmail.com"
              className="text-sm text-[#888888] hover:text-white transition-colors duration-200"
            >
              Email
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
        <Skills />
        <Education />
      </main>
      <Footer />
    </div>
  );
}

export default App;
