import { useState } from 'react';
import { Mail, Github, Music, Copy } from 'lucide-react';

const Contact = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedGithub, setCopiedGithub] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('juandavid123456153123@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const copyGithub = () => {
    navigator.clipboard.writeText('https://github.com/ElJuanDa123456153123');
    setCopiedGithub(true);
    setTimeout(() => setCopiedGithub(false), 2000);
  };

  return (
    <section className="py-12 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {"</>"} Contáctame
          </h1>
          <p className="text-gray-400">
            ¿Tienes un proyecto en mente? ¡Hablemos!
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Column - Email and GitHub */}
          <div className="space-y-4">
            {/* Email Card */}
            <div className="rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Mail className="h-4 w-4 text-primary" />
                <h2 className="text-sm font-bold text-white">Email</h2>
              </div>

              <div className="flex items-center gap-2">
                <p className="text-gray-300 text-sm flex-1">
                  juandavid123456153123@gmail.com
                </p>
                <div className="flex flex-col gap-1 items-end">
                  {copiedEmail && (
                    <span className="text-xs text-primary">Copiado</span>
                  )}
                  <div className="flex gap-1">
                    <button
                      onClick={copyEmail}
                      className="p-2 bg-blue-900/30 hover:bg-blue-900/50 text-white rounded transition-colors"
                      title="Copiar email"
                    >
                      <Copy className="h-3 w-3" />
                    </button>
                    <a
                      href="mailto:juandavid123456153123@gmail.com"
                      className="p-2 bg-primary hover:bg-blue-600 text-white rounded transition-colors"
                      title="Enviar email"
                    >
                      <Mail className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* GitHub Card */}
            <div className="rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Github className="h-4 w-4 text-primary" />
                <h2 className="text-sm font-bold text-white">GitHub</h2>
              </div>

              <div className="flex items-center gap-2">
                <p className="text-gray-300 text-sm flex-1">
                  @ElJuanDa123456153123
                </p>
                <div className="flex flex-col gap-1 items-end">
                  {copiedGithub && (
                    <span className="text-xs text-primary">Copiado</span>
                  )}
                  <div className="flex gap-1">
                    <button
                      onClick={copyGithub}
                      className="p-2 bg-blue-900/30 hover:bg-blue-900/50 text-white rounded transition-colors"
                      title="Copiar enlace"
                    >
                      <Copy className="h-3 w-3" />
                    </button>
                    <a
                      href="https://github.com/ElJuanDa123456153123"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-primary hover:bg-blue-600 text-white rounded transition-colors"
                      title="Visitar GitHub"
                    >
                      <Github className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Interests */}
          <div className="rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Music className="h-6 w-6 text-primary" />
              <h3 className="text-lg font-bold text-white">
                Más allá del código
              </h3>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Cuando no estoy programando, me encontrarás explorando nuevos géneros
              musicales o tocando algún instrumento. La música me mantiene creativo
              y me ayuda a encontrar soluciones innovadoras.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
