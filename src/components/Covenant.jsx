import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

const Covenant = () => {
    const terms = [
        "The Subject (Amber) shall permit a minimum of 15% additional appreciation beyond what is strictly necessary for the duration of this day.",
        "All attempts to deflect sincere compliments through dry wit, irony, or tactical indifference shall be duly recorded and gently ignored.",
        "The Subject reserves the right to change moods, opinions, or conversational direction without prior notice, and shall not be required to justify such changes to any party.",
        "This agreement shall remain in effect until the commencement of the next solar cycle, at which point it may be fondly disregarded."
    ];

    return (
        <section className="section">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5 }}
                className="card"
                style={{
                    maxWidth: '600px',
                    margin: '0 auto',
                    border: '1px double var(--withered-rose)',
                    padding: 'clamp(2rem, 8vw, 4rem) clamp(1.5rem, 5vw, 3rem)'
                }}
            >
                <div className="text-center mb-12">
                    <ShieldCheck size={32} className="text-accent mb-4" style={{ color: 'var(--withered-rose)', margin: '0 auto' }} />
                    <h2 className="font-serif italic" style={{ fontSize: 'clamp(1.5rem, 4vw, 1.75rem)' }}>The Covenant</h2>
                    <p className="text-[10px] uppercase tracking-[0.4em] opacity-30 mt-2">Binding Agreement</p>
                </div>

                <div className="flex flex-col gap-6">
                    {terms.map((term, index) => (
                        <div key={index} className="flex gap-4">
                            <span className="font-serif text-accent" style={{ color: 'var(--withered-rose)', opacity: 0.5, fontSize: '0.9rem' }}>0{index + 1}</span>
                            <p className="mb-0 leading-relaxed" style={{ fontSize: 'clamp(0.8rem, 2vw, 0.9rem)' }}>{term}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-16 pt-8 border-t border-white/5 flex justify-between items-center overflow-hidden">
                    <div style={{ flex: 1, height: '1px', background: 'var(--warm-ash)', opacity: 0.1 }} />
                    <p className="text-[8px] md:text-[10px] uppercase tracking-widest opacity-20 mb-0 italic px-4 whitespace-nowrap">Seal of the Void</p>
                    <div style={{ flex: 1, height: '1px', background: 'var(--warm-ash)', opacity: 0.1 }} />
                </div>
            </motion.div>
        </section>
    );
};

export default Covenant;
