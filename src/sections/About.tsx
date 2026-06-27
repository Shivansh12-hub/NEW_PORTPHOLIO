import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';

const About = () => {
    return (
        <section id="about" className="py-32 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <p className="text-accent-glow font-medium tracking-[0.2em] uppercase text-sm mb-4">
                            Behind the Work
                        </p>
                        <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                            Logic with purpose, <br /> systems with precision.
                        </h2>
                        <div className="space-y-6 text-white/60 text-lg leading-relaxed font-light">
                            <p>
                                I am a backend engineer who believes that the true heart of any digital experience lives within its invisible architecture—the logic, the data, and the flow.
                            </p>
                            <p>
                                I specialize in building robust server-side applications, optimizing database performance, and designing secure, scalable APIs that handle complex business logic with ease.
                            </p>
                            <p>
                                My philosophy is rooted in engineering excellence: Clean code, efficient algorithms, and a focus on reliability. I strive to build systems that aren't just functional, but high-performing and maintainable.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-8 mt-12">
                            <div>
                                <h4 className="text-3xl font-bold text-white mb-1">06+</h4>
                                <p className="text-white/40 text-sm uppercase tracking-widest font-medium">Years Experience</p>
                            </div>
                            <div>
                                <h4 className="text-3xl font-bold text-white mb-1">40+</h4>
                                <p className="text-white/40 text-sm uppercase tracking-widest font-medium">Projects Delivered</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-accent-glow/10 blur-[100px] rounded-full -z-10 animate-pulse-slow" />
                        <GlassCard className="aspect-square relative flex items-center justify-center border-white/5">
                            <div className="text-center p-12">
                                <div className="w-32 h-32 bg-gradient-to-br from-white/20 to-transparent border border-white/10 rounded-full mb-8 mx-auto flex items-center justify-center">
                                    <div className="w-20 h-20 bg-accent-glow/20 rounded-full blur-xl" />
                                </div>
                                <h3 className="text-2xl font-bold mb-4 italic">"First, solve the problem. Then, write the code."</h3>
                                <p className="text-white/40 uppercase tracking-widest text-sm">— John Johnson Project</p>
                            </div>

                            {/* Decorative elements */}
                            <div className="absolute top-8 left-8 w-4 h-4 border-t-2 border-l-2 border-white/20" />
                            <div className="absolute top-8 right-8 w-4 h-4 border-t-2 border-r-2 border-white/20" />
                            <div className="absolute bottom-8 left-8 w-4 h-4 border-b-2 border-l-2 border-white/20" />
                            <div className="absolute bottom-8 right-8 w-4 h-4 border-b-2 border-r-2 border-white/20" />
                        </GlassCard>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
