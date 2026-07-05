import { motion } from "framer-motion";
import profile from "../assets/images/profile.jpg";

function Hero() {
    return (
        <section
            id="home"
            className="min-h-screen bg-slate-950 text-white flex items-center"
        >
            <div className="max-w-7xl mx-auto px-6 w-full">

                <div className="grid md:grid-cols-2 gap-12 items-center">

                    {/* Left */}

                    <motion.div
                        initial={{ opacity: 0, x: -80 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: .8 }}
                    >

                        <p className="text-cyan-400 text-lg mb-3">
                            👋 Hello, I'm
                        </p>

                        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
                            Million
                            <span className="text-cyan-400">
                                {" "}Tesfaye Bekele
                            </span>
                        </h1>

                        <h2 className="text-3xl mt-5 text-slate-300">
                            Full Stack Developer
                        </h2>

                        <p className="mt-6 text-lg text-slate-400 leading-8">
                            I build responsive, scalable and modern web applications using
                            React, Node.js, Express, MongoDB and JavaScript.
                        </p>

                        <div className="mt-10 flex gap-5">
                        

                                <a
                                    href="/Million_Tesfaye_Bekele_CV.pdf"
                                    download
                                    className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-4 rounded-xl font-semibold transition"
                                >
                                    📄 Download CV
                                    </a>

                            <a
                                href="#projects"
                                className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl font-semibold transition"
                            >
                                View Projects
                            </a>

                            <a
                                href="https://github.com/milgity"
                                target="_blank"
                                rel="noreferrer"
                                className="border border-cyan-500 px-8 py-4 rounded-xl hover:bg-cyan-500 transition"
                            >
                                GitHub
                            </a>

                        </div>

                    </motion.div>

                    {/* Right */}

                    <motion.div
                        initial={{ opacity: 0, x: 80 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: .8 }}
                        className="flex justify-center"
                    >

                        <img
                            src={profile}
                            alt="Million Tesfaye Bekele"
                            className="w-80 h-80 md:w-96 md:h-96 rounded-full object-cover border-8 border-cyan-400 shadow-2xl shadow-cyan-500/40"
                        />

                    </motion.div>

                </div>

            </div>
        </section>
    );
}

export default Hero;