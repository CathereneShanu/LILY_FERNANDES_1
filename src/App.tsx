/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Mail, 
  Linkedin, 
  Instagram, 
  MapPin, 
  Calendar, 
  Users, 
  MessageSquare, 
  Zap, 
  Award, 
  TrendingUp, 
  PenTool,
  ArrowRight,
  ExternalLink
} from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-accent selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-brand-bg/80 backdrop-blur-md border-b border-black/5">
        <span className="font-serif text-xl font-semibold tracking-tight">LF.</span>
        <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest">
          <a href="#about" className="hover:text-brand-accent transition-colors">About</a>
          <a href="#experience" className="hover:text-brand-accent transition-colors">Experience</a>
          <a href="#projects" className="hover:text-brand-accent transition-colors">Projects</a>
          <a href="#contact" className="hover:text-brand-accent transition-colors">Contact</a>
        </div>
        <button className="bg-brand-ink text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-brand-accent transition-all">
          Download CV
        </button>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-32 pb-24">
        {/* Hero Section */}
        <section className="mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center md:text-left"
          >
            <span className="uppercase tracking-[0.3em] text-xs font-semibold text-brand-accent mb-6 block">BBA Student @ Christ University</span>
            <h1 className="text-7xl md:text-9xl font-medium leading-[0.9] mb-8 tracking-tighter">
              Lily <br /> Fernandes
            </h1>
            <div className="flex flex-col md:flex-row gap-12 items-start">
              <p className="text-xl md:text-2xl font-serif italic text-brand-ink/70 max-w-xl leading-relaxed">
                "To build a career in marketing and brand communication by leveraging my creativity, communication skills, and hands-on experience in event management and social media engagement."
              </p>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full border border-brand-ink/20 flex items-center justify-center hover:bg-brand-ink hover:text-white transition-all cursor-pointer">
                  <Linkedin size={18} />
                </div>
                <div className="w-12 h-12 rounded-full border border-brand-ink/20 flex items-center justify-center hover:bg-brand-ink hover:text-white transition-all cursor-pointer">
                  <Instagram size={18} />
                </div>
                <div className="w-12 h-12 rounded-full border border-brand-ink/20 flex items-center justify-center hover:bg-brand-ink hover:text-white transition-all cursor-pointer">
                  <Mail size={18} />
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* About Section */}
        <section id="about" className="mb-32 grid md:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeIn}>
            <img 
              src="https://picsum.photos/seed/lily/800/1000" 
              alt="Lily Fernandes" 
              className="rounded-[2rem] aspect-[4/5] object-cover grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.div {...fadeIn} className="space-y-8">
            <h2 className="section-title">About Me</h2>
            <p className="text-lg text-brand-ink/80 leading-relaxed">
              Lily Fernandes is a motivated BBA student at Christ University, Bangalore, with a strong interest in marketing, branding, and communication. 
            </p>
            <p className="text-lg text-brand-ink/80 leading-relaxed">
              She has developed practical experience through active involvement in college events, social media management, and team coordination. Known for her leadership and communication skills, she thrives in dynamic environments that require creativity and people management.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-widest text-brand-ink/50 font-bold">Location</span>
                <p className="font-medium">Bangalore, India</p>
              </div>
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-widest text-brand-ink/50 font-bold">Education</span>
                <p className="font-medium">BBA, Christ University</p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Skills Section */}
        <section className="mb-32">
          <motion.h2 {...fadeIn} className="section-title text-center">Core Expertise</motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: <Calendar size={24} />, label: "Event Planning" },
              { icon: <Instagram size={24} />, label: "Social Media" },
              { icon: <PenTool size={24} />, label: "Content Creation" },
              { icon: <MessageSquare size={24} />, label: "Public Speaking" },
              { icon: <Users size={24} />, label: "Team Leadership" },
              { icon: <TrendingUp size={24} />, label: "Audience Strategy" },
              { icon: <Zap size={24} />, label: "Branding" },
              { icon: <Award size={24} />, label: "Promotion" },
            ].map((skill, i) => (
              <motion.div 
                key={i}
                {...fadeIn}
                transition={{ delay: i * 0.1 }}
                className="glass-card flex flex-col items-center justify-center text-center gap-4 hover:bg-brand-accent hover:text-white transition-all group cursor-default"
              >
                <div className="text-brand-accent group-hover:text-white transition-colors">
                  {skill.icon}
                </div>
                <span className="font-medium text-sm uppercase tracking-widest">{skill.label}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="mb-32">
          <motion.h2 {...fadeIn} className="section-title">Experience</motion.h2>
          <div className="space-y-12">
            <motion.div {...fadeIn} className="grid md:grid-cols-[1fr_2fr] gap-8 pb-12 border-b border-black/5">
              <div className="space-y-2">
                <span className="pill">Student Clubs</span>
                <h3 className="text-2xl font-medium mt-4">Social Media Manager</h3>
                <p className="text-sm text-brand-ink/50">Ongoing</p>
              </div>
              <div className="space-y-4">
                <p className="text-lg text-brand-ink/80">Managed Instagram pages for various student clubs, focusing on growth and engagement.</p>
                <ul className="space-y-3 text-brand-ink/70">
                  <li className="flex gap-3 items-start italic"><ArrowRight size={16} className="mt-1 flex-shrink-0" /> Created posts, captions, and engagement strategies</li>
                  <li className="flex gap-3 items-start italic"><ArrowRight size={16} className="mt-1 flex-shrink-0" /> Improved audience interaction through content experimentation</li>
                  <li className="flex gap-3 items-start italic"><ArrowRight size={16} className="mt-1 flex-shrink-0" /> Observed trends and applied them to improve reach</li>
                </ul>
              </div>
            </motion.div>

            <motion.div {...fadeIn} className="grid md:grid-cols-[1fr_2fr] gap-8 pb-12 border-b border-black/5">
              <div className="space-y-2">
                <span className="pill">College Events</span>
                <h3 className="text-2xl font-medium mt-4">Event Coordinator</h3>
                <p className="text-sm text-brand-ink/50">2023 - Present</p>
              </div>
              <div className="space-y-4">
                <p className="text-lg text-brand-ink/80">Active involvement in organizing and managing large-scale college cultural and academic events.</p>
                <ul className="space-y-3 text-brand-ink/70">
                  <li className="flex gap-3 items-start italic"><ArrowRight size={16} className="mt-1 flex-shrink-0" /> Coordinated volunteers and managed on-ground communication</li>
                  <li className="flex gap-3 items-start italic"><ArrowRight size={16} className="mt-1 flex-shrink-0" /> Assisted in organizing multiple college-level events</li>
                  <li className="flex gap-3 items-start italic"><ArrowRight size={16} className="mt-1 flex-shrink-0" /> Worked in promotions and outreach teams</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="mb-32">
          <motion.h2 {...fadeIn} className="section-title">Featured Projects</motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div {...fadeIn} className="group cursor-pointer">
              <div className="overflow-hidden rounded-[2rem] mb-6">
                <img 
                  src="https://picsum.photos/seed/campaign/800/600" 
                  alt="Social Media Campaign" 
                  className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-medium mb-2">Social Media Campaign</h3>
                  <p className="text-brand-ink/60 italic">College Club Outreach</p>
                </div>
                <ExternalLink size={20} className="text-brand-ink/30 group-hover:text-brand-accent transition-colors" />
              </div>
              <p className="mt-4 text-brand-ink/70 leading-relaxed">
                Created engaging posts and captions that resulted in qualitative improvement in student interaction and reach.
              </p>
            </motion.div>

            <motion.div {...fadeIn} className="group cursor-pointer">
              <div className="overflow-hidden rounded-[2rem] mb-6">
                <img 
                  src="https://picsum.photos/seed/store/800/600" 
                  alt="Instagram Store" 
                  className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-medium mb-2">Mini Business Venture</h3>
                  <p className="text-brand-ink/60 italic">Instagram Store Launch</p>
                </div>
                <ExternalLink size={20} className="text-brand-ink/30 group-hover:text-brand-accent transition-colors" />
              </div>
              <p className="mt-4 text-brand-ink/70 leading-relaxed">
                Co-launched a customized product page, designing posts and handling promotions to generate initial customer interest.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Achievements & Strengths */}
        <section className="mb-32 grid md:grid-cols-2 gap-8">
          <motion.div {...fadeIn} className="glass-card bg-brand-accent text-white border-none">
            <h2 className="text-3xl font-serif mb-8">Achievements</h2>
            <ul className="space-y-6">
              <li className="flex gap-4 items-start">
                <Award className="flex-shrink-0 mt-1" />
                <div>
                  <p className="font-medium">Academic Performance</p>
                  <p className="text-sm text-white/70">Consistently performed with High 80s in school and CGPA ~7+</p>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <Users className="flex-shrink-0 mt-1" />
                <div>
                  <p className="font-medium">Leadership Recognition</p>
                  <p className="text-sm text-white/70">Recognized for leadership in group presentations and club activities</p>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <Zap className="flex-shrink-0 mt-1" />
                <div>
                  <p className="font-medium">Cultural Active Participant</p>
                  <p className="text-sm text-white/70">Active participant in college cultural and academic activities</p>
                </div>
              </li>
            </ul>
          </motion.div>

          <motion.div {...fadeIn} className="glass-card">
            <h2 className="text-3xl font-serif mb-8 text-brand-accent">Growth Mindset</h2>
            <div className="space-y-8">
              <div>
                <h4 className="text-xs uppercase tracking-widest font-bold text-brand-ink/40 mb-3">Key Strengths</h4>
                <div className="flex flex-wrap gap-2">
                  {["Communication", "Initiative", "Creativity", "Teamwork"].map(s => (
                    <span key={s} className="px-3 py-1 bg-brand-accent/10 text-brand-accent rounded-full text-xs font-bold uppercase tracking-wider">{s}</span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest font-bold text-brand-ink/40 mb-3">Areas of Growth</h4>
                <ul className="text-sm space-y-2 text-brand-ink/70 italic">
                  <li>• Better documentation of work</li>
                  <li>• Consistency in long-term projects</li>
                  <li>• Structured marketing analysis</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="text-center py-24 bg-brand-ink text-white rounded-[3rem]">
          <motion.div {...fadeIn}>
            <h2 className="text-5xl md:text-7xl font-serif mb-8">Let's connect.</h2>
            <p className="text-xl text-white/60 mb-12 max-w-lg mx-auto">
              Interested in marketing, branding, or collaboration? I'd love to hear from you.
            </p>
            <a 
              href="mailto:lily.fernandes@example.com" 
              className="inline-flex items-center gap-3 text-2xl md:text-3xl font-serif border-b border-white/20 pb-2 hover:border-white transition-all"
            >
              lily.fernandes@example.com <ArrowRight />
            </a>
            
            <div className="flex justify-center gap-8 mt-16">
              <a href="#" className="text-white/40 hover:text-white transition-colors uppercase tracking-widest text-xs font-bold">LinkedIn</a>
              <a href="#" className="text-white/40 hover:text-white transition-colors uppercase tracking-widest text-xs font-bold">Instagram</a>
              <a href="#" className="text-white/40 hover:text-white transition-colors uppercase tracking-widest text-xs font-bold">Behance</a>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="px-6 py-12 text-center border-t border-black/5">
        <p className="text-xs uppercase tracking-[0.4em] text-brand-ink/30 font-bold">
          © 2026 Lily Fernandes — Portfolio
        </p>
      </footer>
    </div>
  );
}
