import { motion } from 'framer-motion';

const Hero = () => {
    // Smooth scroll handler
    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            {/* Background Glow Accents */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] animate-pulse-slow" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-glow/5 rounded-full blur-[120px] animate-pulse-slow" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-4xl mx-auto text-center"
                >
                    <motion.h1
                        className="text-5xl md:text-8xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40 leading-tight pb-2"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        I architect & build <br /> scalable backend systems.
                    </motion.h1>

                    <motion.p
                        className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 font-light leading-relaxed"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        Backend Engineer specialized in Node.js, Express, and MongoDB, 
                        crafting robust APIs and high-performance server architectures 
                        that power modern digital products.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <button 
                            onClick={() => scrollToSection('projects')}
                            className="w-full sm:w-auto px-8 py-4 bg-white text-black font-medium rounded-full hover:bg-white/90 transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer"
                        >
                            View Projects
                        </button>
                        <button 
                            onClick={() => scrollToSection('contact')}
                            className="w-full sm:w-auto px-8 py-4 glass text-white font-medium rounded-full hover:bg-white/10 border border-white/10 transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer"
                        >
                            Get in Touch
                        </button>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator with continuous downward loop */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer select-none"
                onClick={() => scrollToSection('about')}
            >
                <span className="text-white/30 text-[10px] uppercase tracking-[0.25em] font-medium">Scroll to explore</span>
                <div className="w-[1px] h-12 bg-white/10 relative overflow-hidden rounded-full">
                    <motion.div 
                        className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white to-transparent"
                        animate={{ 
                            y: ["0%", "200%"],
                            opacity: [0, 1, 0]
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;