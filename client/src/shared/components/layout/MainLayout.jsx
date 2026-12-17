import { Container } from './Container.jsx';
import { Footer } from './Footer.jsx';
import { Navbar } from './Navbar.jsx';

export const MainLayout = ({ children, containerSize = 'lg' }) => {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1 py-8 sm:py-10">
        <Container size={containerSize}>{children}</Container>
      </main>

      <Footer />
    </div>
  );
};
