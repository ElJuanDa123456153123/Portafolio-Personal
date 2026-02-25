import Hero from '../components/home/Hero';
import ProjectsSection from '../components/home/ProjectsSection';
import Skills from './Skills';
import Contact from './Contact';

const Home = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <ProjectsSection />
      <Skills />
      <Contact />
    </div>
  );
};

export default Home;
