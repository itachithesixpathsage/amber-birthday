import { motion } from 'framer-motion';

const Traits = () => {
    const traits = [
        {
            title: "The Quiet Intensity",
            description: "You don't need to be the loudest in the room to be the most present."
        },
        {
            title: "Sharp Wit",
            description: "Precisely timed observations that usually leave me speechless."
        },
        {
            title: "Selective Warmth",
            description: "It's rare, which makes it feel like an actual achievement to earn."
        },
        {
            title: "The 'Look'",
            description: "You know the one. The one that says everything without a single word."
        }
    ];

    return (
        <section className="section">
            <h2 className="text-center mb-16 tracking-tight text-muted" style={{ fontWeight: 500, opacity: 0.6 }}>
                Elements of Your Darkness
            </h2>

            <div className="grid md-grid-cols-2" style={{ gap: '1.5rem' }}>
                {traits.map((trait, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.8 }}
                        className="card"
                        style={{ padding: '2rem' }}
                    >
                        <div className="flex items-center mb-4">
                            <div style={{ color: 'var(--withered-rose)', marginRight: '0.75rem', transform: 'rotate(45deg)', display: 'flex' }}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"></polyline><line x1="13" y1="19" x2="19" y2="13"></line><line x1="16" y1="16" x2="20" y2="20"></line><line x1="19" y1="21" x2="21" y2="19"></line></svg>
                            </div>
                            <h3 className="mb-0" style={{ fontSize: 'clamp(1.1rem, 3vw, 1.25rem)' }}>
                                {trait.title}
                            </h3>
                        </div>
                        <p className="mb-0 text-muted" style={{ fontSize: '0.9rem', lineHeight: '1.5' }}>
                            {trait.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Traits;
