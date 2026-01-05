import { motion } from 'framer-motion';
import { resumeData } from '../data/resume';

const SkillCard = ({ title, items, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 hover:border-cyan-500/50 transition-colors"
    >
        <h3 className="text-xl font-semibold text-cyan-400 mb-4">{title}</h3>
        <div className="flex flex-wrap gap-2">
            {items.map((skill, index) => (
                <span
                    key={index}
                    className="px-3 py-1 bg-slate-700/50 text-gray-300 rounded-full text-sm font-medium border border-slate-600 hover:bg-cyan-500/10 hover:text-cyan-300 hover:border-cyan-500/30 transition-all cursor-default"
                >
                    {skill}
                </span>
            ))}
        </div>
    </motion.div>
);

const Skills = () => {
    return (
        <section id="skills" className="py-20 bg-slate-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-purple-400 font-medium tracking-wider uppercase">My Arsenal</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">Technical Skills</h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <SkillCard title="Languages" items={resumeData.skills.languages} delay={0} />
                    <SkillCard title="Frameworks & Web" items={resumeData.skills.frameworks} delay={0.1} />
                    <SkillCard title="Databases & Caching" items={resumeData.skills.databases} delay={0.2} />
                    <SkillCard title="Data Science & ML" items={resumeData.skills.ml_ds} delay={0.3} />
                    <SkillCard title="DevOps & Infrastructure" items={resumeData.skills.devops} delay={0.4} />
                    <SkillCard title="Concepts & Architecture" items={resumeData.skills.concepts} delay={0.5} />
                </div>
            </div>
        </section>
    );
};

export default Skills;
