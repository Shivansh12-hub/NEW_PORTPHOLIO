import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: "Enterprise E-Commerce Platform",
    category: "Full Stack MERN Application",
    description:
      "Developed a scalable e-commerce platform featuring JWT authentication, role-based access control, product and category management, shopping cart, secure order processing, Cloudinary media uploads, and an admin dashboard. Containerized the backend using Docker and deployed services on AWS EC2 with Nginx and PM2.",
    image:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&q=80&w=1000",
    tags: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Cloudinary",
      "Docker",
      "AWS",
      "Nginx"
    ],
    link: "https://e-commerce-chi-ecru-37.vercel.app",
    github: "https://github.com/Shivansh12-hub/E-commerce.git"
  },

  {
    title: "StudyNotion LMS",
    category: "Learning Management System",
    description:
      "Built a full-stack Learning Management System with secure authentication, Razorpay payment integration, course enrollment, instructor dashboards, progress tracking, email notifications, and Cloudinary-based media management using a scalable MERN architecture.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1000",
    tags: [
      "Node.js",
      "Express",
      "MongoDB",
      "React",
      "Razorpay",
      "Cloudinary",
      "JWT",
      "Nodemailer"
    ],
    link: "YOUR_LIVE_DEMO",
    github: "https://github.com/Shivansh12-hub/Study_Notion.git"
  },

  {
    title: "VideoTube",
    category: "Video Sharing Platform",
    description:
      "Designed and developed the backend of a YouTube-inspired platform with 20+ REST APIs supporting video uploads, playlists, subscriptions, comments, likes, watch history, and JWT-based authentication. Implemented Multer, Cloudinary, MongoDB aggregation pipelines, and secure media management.",
    image:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=1000",
    tags: [
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Multer",
      "Cloudinary",
      "REST API"
    ],
    link: "YOUR_LIVE_DEMO",
    github: "https://github.com/Shivansh12-hub/video-tube.git"
  },

];

const Projects = () => {
    return (
        <section id="projects" className="py-32 relative">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                    <div>
                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="text-accent-glow font-medium tracking-[0.2em] uppercase text-sm mb-4"
                        >
                            Selected Work
                        </motion.p>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-6xl font-bold"
                        >
                            Featured Projects
                        </motion.h2>
                    </div>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-white/40 max-w-md text-lg"
                    >
                        A curated selection of my latest work, blending aesthetics with functional excellence.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                        >
                            <GlassCard className="h-full group">
                                <div className="aspect-video overflow-hidden relative">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-charcoal/0 transition-colors duration-300" />
                                </div>

                                <div className="p-8">
                                    <p className="text-accent-glow/60 text-xs font-semibold tracking-widest uppercase mb-2">
                                        {project.category}
                                    </p>
                                    <h3 className="text-2xl font-bold mb-3 group-hover:text-accent-glow transition-colors">
                                        {project.title}
                                    </h3>
                                    <p className="text-white/50 text-sm mb-6 line-clamp-2">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mb-8">
                                        {project.tags.map(tag => (
                                            <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-wider text-white/40">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <a href={project.link} className="flex items-center gap-2 text-sm font-medium text-white hover:text-accent-glow transition-colors">
                                            <ExternalLink size={16} /> Live Demo
                                        </a>
                                        <a href={project.github} className="flex items-center gap-2 text-sm font-medium text-white/50 hover:text-white transition-colors">
                                            <Github size={16} /> Code
                                        </a>
                                    </div>
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
