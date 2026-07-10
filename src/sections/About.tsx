import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';

const About = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <section id="about" className="py-24 md:py-32 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    
                    {/* Left Column - Content & Stats */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        className="z-10"
                    >
                        <motion.p variants={itemVariants} className="text-accent-glow font-medium tracking-[0.2em] uppercase text-sm mb-4">
                            Behind the Work
                        </motion.p>
                        
                        <motion.h2 variants={itemVariants} className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                            Logic with purpose, <br /> systems with precision.
                        </motion.h2>
                        
                        <motion.div variants={itemVariants} className="space-y-6 text-white/60 text-lg leading-relaxed font-light">
                            <p>
                                I am a backend engineer who believes that the true heart of any digital experience lives within its invisible architecture—the logic, the data structures, and the streaming pipeline throughput.
                            </p>
                            <p>
                                I specialize in building robust server-side microservices, optimizing complex database aggregation pipelines, and designing secure, scalable APIs that handle multi-tenant authentication protocols seamlessly.
                            </p>
                            <p>
                                My philosophy is rooted in architectural excellence: clean MVC structure, deterministic logic patterns, and an uncompromising focus on reliability. I build high-performance backend layers designed to scale.
                            </p>
                        </motion.div>

                        <motion.div variants={itemVariants} className="grid grid-cols-2 gap-8 mt-12 border-t border-white/5 pt-8">
                            <div>
                                <h4 className="text-4xl font-bold text-white mb-1">15+</h4>
                                <p className="text-white/40 text-xs uppercase tracking-widest font-semibold">
                                    Production APIs Optimised
                                </p>
                            </div>
                            <div>
                                <h4 className="text-4xl font-bold text-white mb-1">4+</h4>
                                <p className="text-white/40 text-xs uppercase tracking-widest font-semibold">
                                    Full-Scale Architectures
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right Column - Visual Glass Card with Layout Fix */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="relative w-full min-h-[400px] lg:min-h-[500px] flex items-center justify-center"
                    >
                        {/* Ambient Background Glows */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-accent-glow/10 blur-[120px] rounded-full -z-10" />
                        
                        {/* Added explicit classes w-full h-full to prevent collapse inside the flex container */}
                        <GlassCard className="w-full h-full min-h-[400px] lg:min-h-[500px] absolute inset-0 relative flex items-center justify-center border-white/5 overflow-hidden group">
                            <div className="text-center p-8 md:p-12 max-w-sm transition-transform duration-500 group-hover:scale-[0.98]">
                                <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-white/10 to-transparent border border-white/10 rounded-2xl mb-8 mx-auto flex items-center justify-center rotate-45 group-hover:rotate-90 transition-transform duration-700">
                                    <div className="w-10 h-10 bg-accent-glow/20 rounded-xl blur-md -rotate-45" />
                                </div>
                                <h3 className="text-lg md:text-2xl font-medium mb-4 italic text-white/90 leading-relaxed">
                                    "First, solve the problem. Then, write the code."
                                </h3>
                                <p className="text-white/30 uppercase tracking-widest text-xs font-semibold">— John Johnson</p>
                            </div>

                            {/* Floating Tech Tags */}
                            <div className="absolute top-6 left-6 px-3 py-1.5 rounded-full bg-white/[0.02] border border-white/10 text-xs text-white/50 font-mono tracking-wide">
                                node.js
                            </div>
                            <div className="absolute bottom-6 right-6 px-3 py-1.5 rounded-full bg-white/[0.02] border border-white/10 text-xs text-white/50 font-mono tracking-wide">
                                mongodb
                            </div>
                            <div className="absolute top-6 right-6 px-3 py-1.5 rounded-full bg-white/[0.02] border border-white/10 text-xs text-white/50 font-mono tracking-wide">
                                express
                            </div>
                            <div className="absolute bottom-6 left-6 px-3 py-1.5 rounded-full bg-white/[0.02] border border-white/10 text-xs text-white/50 font-mono tracking-wide">
                                mern
                            </div>

                            {/* Geometric Framing Accents */}
                            <div className="absolute top-4 left-4 w-3 h-3 border-t border-l border-white/20" />
                            <div className="absolute top-4 right-4 w-3 h-3 border-t border-r border-white/20" />
                            <div className="absolute bottom-4 left-4 w-3 h-3 border-b border-l border-white/20" />
                            <div className="absolute bottom-4 right-4 w-3 h-3 border-b border-r border-white/20" />
                        </GlassCard>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default About;