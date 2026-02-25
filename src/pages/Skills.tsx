import React from 'react';
import { Code2, Database, Layout, Server } from 'lucide-react';

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    icon: <Layout className="h-6 w-6" />,
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Vue.js'],
  },
  {
    title: 'Backend',
    icon: <Server className="h-6 w-6" />,
    skills: ['PHP', 'Node.js', 'Python', 'C#'],
  },
  {
    title: 'Frameworks & Librerías',
    icon: <Code2 className="h-6 w-6" />,
    skills: ['Laravel', 'Express.js', 'TypeScript', 'TailwindCSS'],
  },
  {
    title: 'Base de Datos & DevOps',
    icon: <Database className="h-6 w-6" />,
    skills: ['MySQL', 'Docker', 'Git', 'Socket.IO'],
  },
];

const certifications = [
  'CISCO Academic - Python',
  'CISCO Academic - Ciberseguridad',
  'CISCO Academic - JavaScript',
];

const Skills = () => {
  return (
    <section className="py-12 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {"</>"} Habilidades Técnicas
          </h1>
          <p className="text-gray-400">
            Tecnologías y herramientas que domino
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="rounded-xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="text-primary">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-white">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-blue-900/50 text-blue-200 rounded-lg text-sm border border-blue-700 hover:border-primary transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="rounded-xl p-8">
          <h2 className="text-2xl font-bold text-white mb-6">
            {"</>"} Certificaciones y Cursos
          </h2>

          <div className="grid gap-4">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="flex items-center gap-4 rounded-lg p-4"
              >
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Code2 className="h-5 w-5 text-primary" />
                </div>
                <p className="text-gray-200 font-medium">{cert}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Learning */}
        <div className="mt-8 rounded-xl p-8">
          <h3 className="text-xl font-bold text-white mb-3">
            Siempre Aprendiendo
          </h3>
          <p className="text-gray-300 leading-relaxed">
            Como desarrollador en constante crecimiento, estoy siempre explorando
            nuevas tecnologías y mejores prácticas. Actualmente me enfoco en
            profundizar mis conocimientos en arquitectura de software y
            optimización de rendimiento web.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
