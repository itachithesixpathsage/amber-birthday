import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Menace = () => {
    const [revealed, setRevealed] = useState(false);

    return (
        <section className="section text-center flex flex-col items-center">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
            >
                <button
                    onClick={() => setRevealed(!revealed)}
                    className={`reveal-btn ${revealed ? 'blood-pulse' : ''}`}
                    style={{ padding: '0.75rem 2rem', borderRadius: '2px' }}
                >
                    {revealed ? "A moment of clarity" : "A moment of honesty"}
                </button>

                <div className="mt-12 flex items-center justify-center" style={{ minHeight: '8rem' }}>
                    <AnimatePresence mode="wait">
                        {revealed && (
                            <motion.p
                                key="menace-text"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 1, ease: "easeInOut" }}
                                className="font-serif italic"
                                style={{ fontSize: '1.3rem', maxWidth: '30rem', margin: 0, color: 'var(--warm-ash)', lineHeight: '1.5' }}
                            >
                                "I know exactly where you keep the metaphorical bodies buried, Amber. And I still chose to build you a website. That should tell you everything."
                            </motion.p>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </section>
    );
};

export default Menace;
