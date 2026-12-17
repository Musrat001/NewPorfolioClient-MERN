import { Container } from './Container.jsx';

export const Footer = () => {
  return (
    <footer className="border-t border-slate-200 py-6 dark:border-[#222736]">
      <Container className="flex flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row dark:text-zinc-400">
        <span>DevPlatform · Modular MERN Architecture</span>
        <span>Phase 2 · Design System</span>
      </Container>
    </footer>
  );
};
