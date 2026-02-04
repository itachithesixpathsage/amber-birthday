import { motion } from 'framer-motion';

const Archives = () => {
    const memories = [
        { id: 1, text: "The first time you delivered a devastating observation with a straight face." },
        { id: 2, text: "That evening when the silence was more comfortable than any conversation." },
        { id: 3, text: "The way you notice the details everyone else misses." },
        { id: 4, text: "A certain shared understanding that doesn't need a name." }
    ];

    return (
        <section className="section">
            <h2 className="text-center mb-16 tracking-tight text-muted" style={{ fontWeight: 500, opacity: 0.6 }}>
                The Archives
            </h2>

            <div className="grid md-grid-cols-2" style={{ gap: '2rem' }}>
                {memories.map((memory, index) => (
                    <motion.div
                        key={memory.id}
                        initial={{ opacity: 0, rotate: index % 2 === 0 ? -2 : 2 }}
                        whileInView={{ opacity: 1, rotate: index % 2 === 0 ? -1 : 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2, duration: 1 }}
                        className="card"
                        style={{
                            padding: '1.5rem 1.5rem 3rem 1.5rem',
                            aspectRatio: '1/1.2',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'flex-end',
                            background: 'var(--smoked-slate)',
                            borderBottom: '8px solid rgba(0,0,0,0.2)'
                        }}
                    >
                        <div style={{
                            flex: 1,
                            background: 'var(--charcoal-ink)',
                            marginBottom: '1rem',
                            opacity: 0.5,
                            border: '1px solid rgba(255,255,255,0.05)'
                        }} />
                        <p className="font-serif italic text-xs mb-0" style={{ color: 'var(--muted-fog)', textAlign: 'center', lineHeight: '1.4' }}>
                            {memory.text}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Archives;
