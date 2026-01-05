import { motion } from 'framer-motion';
import { resumeData } from '../data/resume';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';

const Experience = () => {
    return (
        <section id="experience" className="py-20 bg-slate-800/30">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-cyan-400 font-medium tracking-wider uppercase">Career Path</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">Professional Experience</h2>
                </motion.div>

                <div className="space-y-12">
                    {resumeData.experience.map((job, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative pl-8 border-l-2 border-slate-700"
                        >
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-cyan-500 border-4 border-slate-900 shadow-[0_0_10px_rgba(6,182,212,0.5)]"></div>

                            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-slate-600 transition-colors shadow-lg">
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                                    <div>
                                        <h3 className="text-2xl font-bold text-white">{job.role}</h3>
                                        <div className="flex items-center gap-2 text-cyan-400 font-medium text-lg mt-1">
                                            <FaBriefcase className="text-sm" />
                                            {job.company}
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-start md:items-end gap-1 mt-2 md:mt-0 text-gray-400 text-sm">
                                        <div className="flex items-center gap-2">
                                            <FaCalendarAlt />
                                            {job.period}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <FaMapMarkerAlt />
                                            {job.location}
                                        </div>
                                    </div>
                                </div>

                                <ul className="space-y-3">
                                    {job.description.map((point, i) => (
                                        <li key={i} className="flex items-start gap-3 text-gray-300 leading-relaxed">
                                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-purple-500 flex-shrink-0"></span>
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
