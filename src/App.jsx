import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
    return (
        <div className="bg-slate-900 min-h-screen">
            <Navbar />
            <Hero />
            <Skills />
            <Experience />
            <Education />
            <Projects />
            <Contact />
        </div>
    );
}

export default App;
