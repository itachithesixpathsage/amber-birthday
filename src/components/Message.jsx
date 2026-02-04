import { motion } from 'framer-motion';

const Message = () => {
    return (
        <section className="section">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.5 }}
                className="card relative"
                style={{ maxWidth: '600px', margin: '0 auto', padding: 'clamp(1.5rem, 5vw, 3rem)' }}
            >
                <div className="absolute" style={{ top: 0, left: 0, width: '4px', height: '100%', backgroundColor: 'var(--burnt-amber)', opacity: 0.2 }} />

                <p className="mb-8">
                    Amber,
                </p>

                <p className="mb-6">
                    There’s a specific kind of presence you have.
                    Quiet. Observant. Slightly alarming in the best way.
                    You don’t announce yourself. You just… arrive, and things shift
                </p>

                <p className="mb-6">
                    You’re sharp without being loud, kind without advertising it, and somehow always two steps ahead while pretending you’re not trying. That smile of yours suggests chaos, but the good kind. The kind that keeps things interesting.
                </p>

                <p className="mb-6">
                    What I value most is the calm between moments. The unspoken understanding. The way teasing doesn’t need to be explained, and silence never feels empty. You don’t demand attention. You earn it. Effortlessly. Annoyingly.

                    You make the world feel a little more deliberate.
                    A little less careless.
                    And a lot more honest.
                </p>

                <p className="mb-6">
                    I hope this year brings you things that feel steady, meaningful, and quietly exciting. The kind of joy that doesn’t need proof. The kind you notice later and think, oh… that mattered.
                </p>

                <p className="mt-12 text-accent font-serif italic" style={{ textAlign: 'right', opacity: 0.8, fontSize: 'clamp(0.85rem, 2vw, 1rem)' }}>
                    With affection (and a healthy amount of caution),
                    <br />
                    — Me
                </p>
            </motion.div>
        </section>
    );
};

export default Message;
