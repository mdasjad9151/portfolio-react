import { motion } from 'framer-motion';
import { resumeData } from '../data/resume';
import profileImg from '../assets/profile.png';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Hero = () => {
    return (
        <section id="about" className="min-h-screen flex items-center justify-center pt-16 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="flex flex-col md:flex-row items-center justify-between gap-10">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 text-center md:text-left"
                    >
                        <h2 className="text-cyan-400 font-medium text-lg mb-2">Hello, I'm</h2>
                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
                            {resumeData.name}
                        </h1>
                        <h3 className="text-2xl md:text-3xl text-gray-400 mb-6">
                            I am a <span className="text-purple-400">{resumeData.role}</span>
                        </h3>
                        <p className="text-gray-400 max-w-lg mx-auto md:mx-0 mb-8 leading-relaxed">
                            Passionate about building scalable full-stack applications and ML pipelines.
                            Currently optimizing analytics engines and crafting resilient microservices.
                        </p>

                        <div className="flex items-center justify-center md:justify-start gap-4">
                            <a
                                href={resumeData.contact.social[0].url}
                                target="_blank"
                                rel="noreferrer"
                                className="p-3 bg-slate-800 rounded-full text-cyan-400 hover:bg-slate-700 hover:text-white transition-all hover:-translate-y-1 shadow-lg shadow-cyan-500/10"
                            >
                                <FaLinkedin size={24} />
                            </a>
                            <a
                                href={resumeData.contact.social[1].url}
                                target="_blank"
                                rel="noreferrer"
                                className="p-3 bg-slate-800 rounded-full text-purple-400 hover:bg-slate-700 hover:text-white transition-all hover:-translate-y-1 shadow-lg shadow-purple-500/10"
                            >
                                <FaGithub size={24} />
                            </a>
                            <a
                                href={`mailto:${resumeData.contact.email}`}
                                className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all hover:scale-105"
                            >
                                Contact Me
                            </a>
                        </div>
                    </motion.div>

                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 relative"
                    >
                        <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto">
                            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full blur-2xl opacity-20 animate-pulse"></div>
                            <img
                                src={profileImg}
                                alt={resumeData.name}
                                className="relative w-full h-full object-cover rounded-full border-4 border-slate-800 shadow-2xl z-10"
                            />

                            {/* Floating badges */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -top-4 -right-4 bg-slate-800 p-3 rounded-xl border border-slate-700 shadow-xl z-20"
                            >
                                <span className="text-2xl">🚀</span>
                            </motion.div>
                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                className="absolute -bottom-4 -left-4 bg-slate-800 p-3 rounded-xl border border-slate-700 shadow-xl z-20"
                            >
                                <span className="text-2xl">💻</span>
                            </motion.div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
