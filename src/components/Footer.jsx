import { motion } from 'framer-motion';

const Footer = () => {
    return (
        <footer className="section text-center">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, delay: 0.5 }}
            >
                <div className="ornate-line" />

                <p className="font-serif mb-4" style={{ fontSize: 'clamp(1.75rem, 6vw, 2.5rem)', opacity: 0.9 }}>
                    Happy Birthday, Amber.
                </p>
                <p className="text-muted tracking-wide" style={{ fontSize: 'clamp(0.75rem, 2vw, 0.85rem)', opacity: 0.4, letterSpacing: '0.1em' }}>
                    May your year be as sharp and intentional as you are.
                </p>

                <p className="mt-16 uppercase text-muted" style={{ fontSize: '9px', letterSpacing: '0.6em', opacity: 0.15 }}>
                    February 4, 2026
                </p>
            </motion.div>
        </footer>
    );
};

export default Footer;
