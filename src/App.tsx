import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import MobileMenu from './components/layout/MobileMenu';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Skills from './pages/Skills';
import Contact from './pages/Contact';

// Layout Component
const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <MobileMenu />
      <main className="flex-1 pt-20">
        <div className="max-w-3xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Layout>
              <Home />
            </Layout>
          }
        />
        <Route
          path="/sobre-mi"
          element={
            <Layout>
              <Home />
            </Layout>
          }
        />
        <Route
          path="/proyectos"
          element={
            <Layout>
              <Projects />
            </Layout>
          }
        />
        <Route
          path="/habilidades"
          element={
            <Layout>
              <Skills />
            </Layout>
          }
        />
        <Route
          path="/contacto"
          element={
            <Layout>
              <Contact />
            </Layout>
          }
        />
        {/* Catch all route */}
        <Route
          path="*"
          element={
            <Layout>
              <div className="container mx-auto px-4 py-12 text-center">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                  404
                </h1>
                <p className="text-gray-600 mb-8">
                  Página no encontrada
                </p>
                <a
                  href="/"
                  className="text-primary hover:underline font-medium"
                >
                  Volver al inicio
                </a>
              </div>
            </Layout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
