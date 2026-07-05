import { motion } from "framer-motion";

function About() {
    const stats = [
        { number: "10+", label: "Technologies Learned" },
        { number: "3+", label: "Projects Completed" },
        { number: "100%", label: "Commitment to Learning" },
    ];

    return (
        <section
            id="about"
            className="bg-slate-900 text-white py-24"
        >
            <div className="max-w-7xl mx-auto px-6">

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                >

                    <h2 className="text-4xl font-bold text-center mb-8">
                        About Me
                    </h2>

                    <p className="text-slate-300 text-lg leading-8 max-w-4xl mx-auto text-center">
                        I'm <span className="text-cyan-400 font-semibold">Million Tesfaye Bekele</span>,
                        a Computer Science graduate and Full Stack Developer passionate about
                        building modern web applications with the MERN stack. I enjoy solving
                        real-world problems, learning new technologies, and creating software
                        that is fast, responsive, and user-friendly.
                    </p>

                </motion.div>

                <div className="grid md:grid-cols-3 gap-8 mt-16">

                    {stats.map((stat) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="bg-slate-800 rounded-2xl p-8 text-center border border-slate-700 hover:border-cyan-400 transition"
                        >
                            <h3 className="text-5xl font-bold text-cyan-400">
                                {stat.number}
                            </h3>

                            <p className="mt-4 text-slate-300">
                                {stat.label}
                            </p>
                        </motion.div>
                    ))}

                </div>

            </div>
        </section>
    );
}

export default About;