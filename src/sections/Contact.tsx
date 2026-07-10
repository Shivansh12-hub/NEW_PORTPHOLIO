import { motion } from 'framer-motion';
import { Instagram, Linkedin, Github, ArrowRight } from 'lucide-react';
import GlassCard from '../components/GlassCard';

const Contact = () => {
    return (
        <section id="contact" className="py-32 relative">
            <div className="container mx-auto px-6">
                <GlassCard className="max-w-5xl mx-auto overflow-hidden">
                    <div className="grid grid-cols-1 md:grid-cols-2">
                        {/* Left Column - Text */}
                        <div className="p-8 md:p-16 border-b md:border-b-0 md:border-r border-white/10">
                            <motion.p
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                className="text-accent-glow font-medium tracking-[0.2em] uppercase text-sm mb-4"
                            >
                                Let's Connect
                            </motion.p>

                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                className="text-4xl md:text-6xl font-bold mb-8 leading-tight"
                            >
                                Let's build <br />
                                something <br />
                                amazing.
                            </motion.h2>

                            <p className="text-white/50 text-lg mb-12 font-light leading-relaxed">
                                Backend Developer open to internship opportunities. Building scalable backend applications with the MERN stack, managing complex data structures, and solving real-world problems.
                            </p>

                            <div className="flex gap-6 items-center">
                                <a href="https://github.com/shivansh12-hub" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                                    <Github size={20} />
                                </a>
                                <a href="https://www.linkedin.com/in/shivansh1208/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                                    <Linkedin size={20} />
                                </a>
                                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                                    <Instagram size={20} />
                                </a>
                            </div>
                        </div>

                        {/* Right Column - CTA/Links */}
                        <div className="p-8 md:p-16 flex flex-col justify-center gap-8 bg-white/[0.01]">
                            <a
                                href="mailto:shivanshcoc11@gmail.com"
                                className="group flex items-center justify-between p-8 rounded-3xl border border-white/10 hover:border-accent-glow/50 hover:bg-accent-glow/5 transition-all"
                            >
                                <div className="overflow-hidden">
                                    <p className="text-white/40 text-xs uppercase tracking-[0.2em] mb-2">Send an email</p>
                                    <h4 className="text-lg lg:text-xl font-bold truncate">shivanshgupta2028@gmail.com</h4>
                                </div>
                                <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-full bg-white/5 group-hover:bg-accent-glow group-hover:text-white transition-all">
                                    <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                                </div>
                            </a>

                            <div className="p-8 rounded-3xl border border-white/10 relative overflow-hidden group">
                                <div className="absolute inset-0 bg-accent-glow/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                <h4 className="text-xl font-bold mb-4 relative z-10">Direct Contact</h4>
                                <p className="text-white/60 relative z-10">Ghaziabad, India</p>
                                <p className="text-white/60 relative z-10 mt-1">+91 9795512130</p>
                                <div className="flex items-center gap-2 mt-4 relative z-10">
                                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                    <span className="text-white/30 text-xs uppercase tracking-widest">Available for hire</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </GlassCard>

                <footer className="mt-32 text-center text-white/20 text-sm font-medium tracking-widest uppercase pb-12">
                    © 2026 portPholio. Designed and Built by ~Shivansh.
                </footer>
            </div>
        </section>
    );
};

export default Contact;