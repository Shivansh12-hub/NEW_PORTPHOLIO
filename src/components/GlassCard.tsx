import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface GlassCardProps {
    children: ReactNode;
    className?: string;
}

const GlassCard = ({ children, className = "" }: GlassCardProps) => {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className={`glass glass-hover rounded-3xl overflow-hidden ${className}`}
        >
            {children}
        </motion.div>
    );
};

export default GlassCard;
