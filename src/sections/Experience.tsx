import { motion } from 'framer-motion';

const experiences = [
    {
        company: 'Visionary Tech',
        role: 'Senior UI/UX Designer',
        period: '2022 — Present',
        desc: 'Leading the design system initiative, improving consistency across 5+ products. Collaborating with engineers to ensure high-fidelity implementation of cinematic UIs.'
    },
    {
        company: 'BlueWave Digital',
        role: 'Frontend Engineer',
        period: '2020 — 2022',
        desc: 'Developed high-performance web applications using React and Next.js. Optimized core web vitals resulting in a 30% increase in organic traffic.'
    },
    {
        company: 'Creative Labs',
        role: 'Product Designer',
        period: '2018 — 2020',
        desc: 'Designed user-centric interfaces for mobile and web. Conducted user research and usability testing to iterate on product features.'
    }
];

const Experience = () => {
    return (
        <section id="experience" className="py-32 relative">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto">
                    <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="text-accent-glow font-medium tracking-[0.2em] uppercase text-sm mb-4"
                    >
                        Credibility
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold mb-16"
                    >
                        Work Experience
                    </motion.h2>

                    <div className="space-y-12">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={exp.company}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="group relative pl-8 border-l border-white/10 hover:border-accent-glow transition-colors"
                            >
                                {/* Timeline Dot */}
                                <div className="absolute left-[-5px] top-0 w-[9px] h-[9px] bg-white/20 rounded-full group-hover:bg-accent-glow transition-colors" />

                                <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 mb-4">
                                    <div>
                                        <h3 className="text-2xl font-bold group-hover:text-accent-glow transition-colors">{exp.role}</h3>
                                        <p className="text-white/60 font-medium text-lg">{exp.company}</p>
                                    </div>
                                    <span className="text-white/30 font-heading tabular-nums">{exp.period}</span>
                                </div>
                                <p className="text-white/50 leading-relaxed max-w-2xl font-light">
                                    {exp.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
