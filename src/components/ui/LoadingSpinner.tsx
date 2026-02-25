import { cn } from '../../utils/cn';

export interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const LoadingSpinner = ({ size = 'md', className }: LoadingSpinnerProps) => {
  const sizes = {
    sm: 'h-4 w-4 border-2',
    md: 'h-8 w-8 border-3',
    lg: 'h-12 w-12 border-4',
  };

  return (
    <div className="flex items-center justify-center" role="status">
      <div
        className={cn(
          'rounded-full border-primary border-t-transparent animate-spin',
          sizes[size],
          className
        )}
        aria-label="Cargando..."
      />
    </div>
  );
};

export default LoadingSpinner;
