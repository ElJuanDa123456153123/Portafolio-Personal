import { Link } from 'react-router-dom';
import { X, User, Github, Mail } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';

const MobileMenu = () => {
  const { isMobileMenuOpen, closeMobileMenu } = useUIStore();

  if (!isMobileMenuOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-50 animate-fadeIn md:hidden"
        onClick={closeMobileMenu}
      />

      {/* Menu Drawer */}
      <div className="fixed right-0 top-0 bottom-0 w-[80%] max-w-sm bg-secondary z-50 shadow-xl animate-slideInRight md:hidden overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-primary text-white p-4 flex items-center justify-between z-10">
          <span className="font-bold text-lg">Menú</span>
          <button
            onClick={closeMobileMenu}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Cerrar menú"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Profile Section */}
          <div className="mb-6 pb-6 border-b border-blue-800">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-12 w-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                JD
              </div>
              <div>
                <p className="font-semibold text-white">Juan David Guzman</p>
                <p className="text-sm text-gray-400">Full Stack Developer</p>
              </div>
            </div>
          </div>

          {/* Main Navigation */}
          <nav className="space-y-1">
            <Link
              to="/sobre-mi"
              onClick={closeMobileMenu}
              className="flex items-center gap-3 px-4 py-3 text-gray-200 hover:bg-blue-900/50 rounded-lg transition-colors"
            >
              <User className="h-4 w-4" />
              <span>Sobre Mí</span>
            </Link>
            <Link
              to="/proyectos"
              onClick={closeMobileMenu}
              className="flex items-center gap-3 px-4 py-3 text-gray-200 hover:bg-blue-900/50 rounded-lg transition-colors"
            >
              <Github className="h-4 w-4" />
              <span>Proyectos</span>
            </Link>
            <Link
              to="/habilidades"
              onClick={closeMobileMenu}
              className="flex items-center gap-3 px-4 py-3 text-gray-200 hover:bg-blue-900/50 rounded-lg transition-colors"
            >
              <Mail className="h-4 w-4" />
              <span>Habilidades</span>
            </Link>
            <Link
              to="/contacto"
              onClick={closeMobileMenu}
              className="flex items-center gap-3 px-4 py-3 text-gray-200 hover:bg-blue-900/50 rounded-lg transition-colors"
            >
              <Mail className="h-4 w-4" />
              <span>Contacto</span>
            </Link>
          </nav>

          {/* Contact */}
          <div className="mt-6 pt-6 border-t border-blue-800">
            <a
              href="mailto:juandavid123456153123@gmail.com"
              className="flex items-center gap-3 px-4 py-3 text-gray-200 hover:bg-blue-900/50 rounded-lg transition-colors"
            >
              <Mail className="h-4 w-4" />
              <span>Enviar Email</span>
            </a>
            <a
              href="https://github.com/ElJuanDa123456153123"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-4 py-3 text-gray-200 hover:bg-blue-900/50 rounded-lg transition-colors"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileMenu;
