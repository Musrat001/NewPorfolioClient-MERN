import { MotionConfig } from 'framer-motion';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../features/auth/context/AuthProvider.jsx';
import { ToastProvider } from '../shared/components/ui/ToastProvider.jsx';
import { ThemeProvider } from './providers/ThemeProvider.jsx';
import { AppRouter } from './router.jsx';

export const App = () => {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <BrowserRouter>
              <AppRouter />
            </BrowserRouter>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </MotionConfig>
  );
};
