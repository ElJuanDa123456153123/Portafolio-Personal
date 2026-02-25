import { Github, ExternalLink, Building2, Calendar, Mail, Star, Briefcase } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  detailedDescription: string;
  technologies: string[];
  image: string;
  company?: string;
  period?: string;
  link?: string;
  github?: string;
  status: 'completed' | 'in-progress';
}

const personalProjects: Project[] = [
  {
    id: '1',
    title: 'Calculadora de Atenuación de Redes FTTH',
    description: 'Calculadora de redes responsive para móvil y PC',
    detailedDescription: 'Aplicación web que permite agregar cajas y categorías de atenuación para redes FTTH, calculando automáticamente el total de pérdida de señal. Diseño responsive y funcionalidad completa.',
    technologies: ['HTML', 'CSS', 'C#', 'Docker', 'Render'],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
    github: 'https://github.com/ElJuanDa123456153123/Calculadora-redes',
    status: 'completed',
  },
];

const practiceProjects: Project[] = [
  {
    id: '2',
    title: 'Sistema Inmobiliario',
    description: 'Sistema web completo para administrar inmobiliaria',
    detailedDescription: 'Sistema completo para gestión de propiedades inmobiliarias. Desarrollé el componente de contacto con backend, formularios de detalle, y mapa responsivo para móvil y desktop. Participación fullstack en el desarrollo.',
    technologies: ['Vue.js', 'PHP Laravel', 'TypeScript', 'Node.js'],
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
    company: '365Soft',
    period: 'Prácticas',
    status: 'completed',
  },
  {
    id: '3',
    title: 'Sistema de Terrenos',
    description: 'Sistema completo con mapa interactivo y gestión integral',
    detailedDescription: 'Sistema de gestión de terrenos con mapa interactivo mostrando estados (disponible, reservado, vendido), cálculo de cuotas mensuales con descuentos, gestión de usuarios, contratos, calendario y más. Desarrollé componente calendario fullstack, mejoras en Negocios con seeders, y mejoras generales de UX/UI.',
    technologies: ['Vue.js', 'PHP Laravel', 'TypeScript', 'JavaScript', 'Node.js'],
    image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80',
    company: '365Soft',
    period: 'Prácticas',
    status: 'completed',
  },
  {
    id: '4',
    title: 'Sistema de Tickets',
    description: 'Sistema de venta de tickets con selección de asientos',
    detailedDescription: 'Sistema completo de venta de tickets. Desarrollé todo el frontend público (inicio, eventos, detalle, selección de asientos, checkout, generación de QR) y el backend del componente Eventos. Incluye panel administrativo con dashboard, métricas y gestión completa.',
    technologies: ['React', 'TypeScript', 'Express.js', 'Socket.IO', 'TailwindCSS', 'Zustand', 'TanStack Query'],
    image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=800&q=80',
    company: '365Soft',
    period: 'Prácticas',
    status: 'in-progress',
  },
];

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <div className="rounded-xl overflow-hidden hover:shadow-xl transition-all">
      <div className="flex flex-col md:flex-row">
        {/* Image */}
        <div className="md:w-2/5">
          <div className="relative">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-64 md:h-full object-cover"
            />
            {project.status === 'in-progress' && (
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-yellow-500/90 text-black text-xs font-bold rounded-full">
                  EN PROCESO
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-6">
          <h2 className="text-2xl font-bold text-white mb-3">
            {project.title}
          </h2>

          {/* Company & Period */}
          {project.company && (
            <div className="flex flex-wrap gap-4 mb-4 text-sm">
              <div className="flex items-center gap-2 text-gray-400">
                <Building2 className="h-4 w-4" />
                <span>{project.company}</span>
              </div>
              {project.period && (
                <div className="flex items-center gap-2 text-gray-400">
                  <Calendar className="h-4 w-4" />
                  <span>{project.period}</span>
                </div>
              )}
            </div>
          )}

          <p className="text-gray-300 mb-4 leading-relaxed">
            {project.detailedDescription}
          </p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 bg-primary/20 text-primary text-xs rounded-full border border-primary/30"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-4">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-blue-900/30 hover:bg-blue-900/50 text-blue-300 rounded-lg text-sm font-medium transition-all"
              >
                <Github className="h-4 w-4" />
                Ver Código
              </a>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-primary/20 hover:bg-primary/30 text-primary rounded-lg text-sm font-medium transition-all border border-primary/30"
              >
                <ExternalLink className="h-4 w-4" />
                Ver Proyecto
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  return (
    <div className="min-h-screen py-12 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {"</>"} Mis Proyectos
          </h1>
          <p className="text-gray-400">
            Una selección de proyectos personales y experiencia profesional
          </p>
        </div>

        {/* Personal Projects */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Star className="h-6 w-6 text-yellow-500" />
            <h2 className="text-2xl font-bold text-white">
              Proyectos Personales
            </h2>
          </div>
          <div className="space-y-8">
            {personalProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        {/* Practice Projects */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Briefcase className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-bold text-white">
              Experiencia Profesional
            </h2>
          </div>
          <div className="space-y-8">
            {practiceProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center rounded-xl p-8">
          <h3 className="text-xl font-bold text-white mb-3">
            ¿Tienes un proyecto en mente?
          </h3>
          <p className="text-gray-300 mb-6">
            Estoy siempre abierto a nuevas oportunidades y colaboraciones
          </p>
          <a
            href="/contacto"
            className="inline-flex items-center gap-2 bg-primary hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            <Mail className="h-5 w-5" />
            {"</>"} Contáctame
          </a>
        </div>
      </div>
    </div>
  );
};

export default Projects;
