import { cn } from '@/utils/cn';
import { Loader2 } from 'lucide-react';


const Loader = ({ 
  size = 'md', 
  fullScreen = false, 
  text = 'Loading...',
  className 
}) => {
  const sizes = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark-50/80 dark:bg-dark-950/80 backdrop-blur-sm">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className={cn(sizes[size], 'text-primary-600 animate-spin')} />
          {text && <p className="text-dark-600 dark:text-dark-400 font-medium">{text}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className={cn('flex items-center justify-center gap-3', className)}>
      <Loader2 className={cn(sizes[size], 'text-primary-600 animate-spin')} />
      {text && <span className="text-dark-500 text-sm">{text}</span>}
    </div>
  );
};

export default Loader;