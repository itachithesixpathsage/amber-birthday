import { motion } from 'framer-motion';

const Playlist = () => {
    const tracks = [
        { title: "Lullaby for the Cynic", duration: "4:20" },
        { title: "Midnight Observations", duration: "3:45" },
        { title: "Controlled Chaos", duration: "5:12" },
        { title: "The Art of Saying Nothing", duration: "2:58" },
        { title: "Withered Elegance", duration: "6:01" }
    ];

    return (
        <section className="section">
            <div className="card" style={{ maxWidth: '500px', margin: '0 auto', background: 'rgba(27, 31, 36, 0.4)', padding: 'clamp(1.5rem, 5vw, 2.5rem)' }}>
                <div className="flex items-center gap-4 mb-12 px-2">
                    <div style={{ color: 'var(--withered-rose)' }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>
                    </div>
                    <h2 className="font-serif mb-0" style={{ fontSize: 'clamp(1.25rem, 4vw, 1.5rem)', fontWeight: 500 }}>The Midnight Playlist</h2>
                </div>

                <div className="flex flex-col">
                    {tracks.map((track, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.8 }}
                            className="flex justify-between items-center py-4 border-b border-white/5 hover:bg-white/5 px-2 transition-colors cursor-default group"
                            style={{ overflow: 'hidden' }}
                        >
                            <div className="flex gap-4 items-center" style={{ flex: 1, minWidth: 0 }}>
                                <span className="text-[10px] font-serif opacity-20 group-hover:text-accent group-hover:opacity-100 transition-all" style={{ color: 'var(--withered-rose)' }}>{index + 1}</span>
                                <p className="mb-0 text-sm group-hover:text-warm-ash transition-colors" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{track.title}</p>
                            </div>
                            <span className="text-[10px] uppercase tracking-tighter opacity-20 ml-4">{track.duration}</span>
                        </motion.div>
                    ))}
                </div>

                <p className="mt-12 text-center text-[10px] uppercase tracking-[0.3em] opacity-20 italic">
                    For the quiet hours.
                </p>
            </div>
        </section>
    );
};

export default Playlist;
