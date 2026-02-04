import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="min-h-screen flex flex-col justify-center items-center text-center section relative overflow-hidden">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="gothic-border"
                style={{ padding: '0 1rem' }}
            >
                <h1 className="mb-6">
                    Happy Birthday, <span className="text-accent" style={{ color: 'var(--withered-rose)' }}>Amber</span>
                </h1>
                <p className="font-serif italic text-muted" style={{ fontSize: 'clamp(1rem, 3vw, 1.25rem)', letterSpacing: '0.05em' }}>
                    For the person who sees everything, but says very little.
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.3 }}
                transition={{ delay: 1.5, duration: 2 }}
                className="absolute uppercase tracking-widest text-muted"
                style={{ bottom: '2rem', fontSize: '0.65rem' }}
            >
                Scroll into the dark
            </motion.div>
        </section>
    );
};

export default Hero;
