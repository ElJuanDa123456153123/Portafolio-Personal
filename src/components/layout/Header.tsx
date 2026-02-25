import { Link } from 'react-router-dom';
import { Menu, Github } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';

const Header = () => {
  const { toggleMobileMenu } = useUIStore();

  return (
    <header className="fixed top-0 left-0 right-0 h-12 z-50">
      <div className="max-w-3xl mx-auto mt-2 h-12 flex items-center px-4 relative">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <Github className="h-5 w-5 text-white" />
          <span className="text-white font-semibold text-base">
            Repositorio
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-6">
          <Link
            to="/sobre-mi"
            className="text-white hover:opacity-90 transition-opacity text-sm font-medium"
          >
            SOBRE MÍ
          </Link>
          <Link
            to="/proyectos"
            className="text-white hover:opacity-90 transition-opacity text-sm font-medium"
          >
            PROYECTOS
          </Link>
          <Link
            to="/habilidades"
            className="text-white hover:opacity-90 transition-opacity text-sm font-medium"
          >
            HABILIDADES
          </Link>
          <Link
            to="/contacto"
            className="text-white hover:opacity-90 transition-opacity text-sm font-medium"
          >
            CONTACTO
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMobileMenu}
          className="md:hidden absolute right-2 text-white p-1 hover:bg-white/10 rounded-lg transition-colors"
          aria-label="Abrir menú"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
};

export default Header;
