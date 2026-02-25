import { useState } from 'react';
import { Github, Mail } from 'lucide-react';

const Hero = () => {
  const [emailCopied, setEmailCopied] = useState(false);
  const email = 'juandavid123456153123@gmail.com';

  const handleEmailClick = () => {
    // Try to open mail client
    window.location.href = `mailto:${email}`;

    // Also copy to clipboard as backup
    navigator.clipboard.writeText(email).then(() => {
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    });
  };

  return (
    <section className="relative w-full py-16 md:py-20">
      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 flex flex-col md:flex-row items-center gap-8">
        {/* Photo Circle */}
        <div className="flex-shrink-0">
          <img
            src="/JuanDavid.jpeg"
            alt="Juan David Guzman Zeballos"
            className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover shadow-2xl border-4 border-white/20"
          />
        </div>

        {/* Info */}
        <div className="text-center md:text-left flex-1">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            {"</>"} Juan David Guzman Zeballos
          </h1>
          <p className="text-lg text-blue-200 font-medium mb-4">
            Full Stack Developer
          </p>
          <p className="text-sm md:text-base text-gray-200 mb-4 leading-relaxed">
            Desarrollador web apasionado por crear experiencias interactivas y ordenadas.
            Estudiante en constante evolución, explorando el amplio mundo de la programación.
          </p>

          <div className="flex flex-wrap gap-3 justify-center md:justify-start">
            <a
              href="https://github.com/ElJuanDa123456153123"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all border border-white/20"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <button
              onClick={handleEmailClick}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all border border-white/20"
            >
              <Mail className="h-4 w-4" />
              {emailCopied ? '¡Copiado!' : 'Email'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
