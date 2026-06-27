import { motion } from 'framer-motion';
import {
    Layers,
    Terminal,
    Globe,
    Wind,
    Zap,
    Cpu
} from 'lucide-react';

const skills = [
    { name: 'Backend Eng', icon: <Terminal size={24} />, desc: 'Building robust, scalable server-side systems with Node.js & Express.' },
    { name: 'Database Design', icon: <Cpu size={24} />, desc: 'Architecting efficient data models and optimizing MongoDB/NoSQL performance.' },
    { name: 'API Architecture', icon: <Globe size={24} />, desc: 'Designing secure, RESTful APIs with clear documentation and standards.' },
    { name: 'Security & Auth', icon: <Zap size={24} />, desc: 'Implementing JWT, OAuth, and secure password hashing with Bcrypt.' },
    { name: 'Payment Systems', icon: <Layers size={24} />, desc: 'Integrating complex payment gateways like Razorpay for seamless transactions.' },
    { name: 'Cloud Services', icon: <Wind size={24} />, desc: 'Leveraging Cloudinary and other services for media and asset management.' },
];

const Skills = () => {
    return (
        <section id="skills" className="py-32 bg-white/[0.02] border-y border-white/5">
            <div className="container mx-auto px-6">
                <div className="max-w-3xl mb-20 text-center mx-auto">
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-accent-glow font-medium tracking-[0.2em] uppercase text-sm mb-4"
                    >
                        Capabilities
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold mb-6"
                    >
                        Tools & Expertise
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-white/40 text-lg"
                    >
                        I leverage a modern stack to build digital products that are not only beautiful but robust and performant.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            viewport={{ once: true }}
                            className="p-8 rounded-2xl border border-white/5 hover:bg-white/[0.03] hover:border-white/10 transition-all group"
                        >
                            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent-glow/20 group-hover:text-accent-glow transition-all">
                                {skill.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{skill.name}</h3>
                            <p className="text-white/40 text-sm leading-relaxed">
                                {skill.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
