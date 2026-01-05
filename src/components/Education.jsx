import { motion } from 'framer-motion';
import { resumeData } from '../data/resume';
import { FaGraduationCap } from 'react-icons/fa';

const Education = () => {
    return (
        <section id="education" className="py-20 bg-slate-800/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">Education</h2>
                </motion.div>

                <div className="flex flex-col gap-8 max-w-3xl mx-auto">
                    {resumeData.education.map((edu, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-slate-800 p-6 rounded-2xl border border-slate-700 flex items-start gap-4 hover:border-cyan-500/30 transition-colors"
                        >
                            <div className="p-3 bg-slate-700 rounded-xl text-cyan-400">
                                <FaGraduationCap size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white">{edu.institution}</h3>
                                <p className="text-lg text-purple-400 font-medium">{edu.degree}</p>
                                <div className="flex flex-wrap gap-4 mt-2 text-gray-400 text-sm">
                                    <span>{edu.period}</span>
                                    <span className="text-slate-600">•</span>
                                    <span className="text-cyan-400">{edu.score}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
