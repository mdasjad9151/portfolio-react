import { motion } from 'framer-motion';
import { resumeData } from '../data/resume';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';

const Contact = () => {
    return (
        <section id="contact" className="py-20 bg-gradient-to-t from-slate-900 via-slate-900 to-slate-800">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <span className="text-cyan-400 font-medium tracking-wider uppercase">Get In Touch</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-8">Let's work together</h2>
                    <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
                        I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>

                    <a
                        href={`mailto:${resumeData.contact.email}`}
                        className="inline-block px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full font-bold text-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all hover:-translate-y-1"
                    >
                        Say Hello
                    </a>

                    <div className="mt-16 flex justify-center gap-8">
                        <a href={resumeData.contact.social[0].url} className="text-gray-400 hover:text-cyan-400 transition-colors">
                            <FaLinkedin size={28} />
                        </a>
                        <a href={resumeData.contact.social[1].url} className="text-gray-400 hover:text-white transition-colors">
                            <FaGithub size={28} />
                        </a>
                        <a href={`mailto:${resumeData.contact.email}`} className="text-gray-400 hover:text-purple-400 transition-colors">
                            <FaEnvelope size={28} />
                        </a>
                    </div>

                    <div className="mt-12 pt-8 border-t border-slate-800 text-gray-500 text-sm">
                        <p>© {new Date().getFullYear()} {resumeData.name}. All rights reserved.</p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
