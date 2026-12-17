const MAX_WIDTH_CLASSES = {
  sm: 'max-w-3xl',
  md: 'max-w-5xl',
  lg: 'max-w-6xl',
  xl: 'max-w-7xl',
  full: 'max-w-full',
};

export const Container = ({ children, size = 'lg', className = '' }) => {
  return (
    <div
      className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${MAX_WIDTH_CLASSES[size] || MAX_WIDTH_CLASSES.lg} ${className}`}
    >
      {children}
    </div>
  );
};
