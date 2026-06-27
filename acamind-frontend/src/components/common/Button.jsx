import React from 'react';
import { cn } from '@/utils/cn';
import { Loader2 } from 'lucide-react';

const Button = React.forwardRef(({ children, variant = 'primary', size = 'md', isLoading = false, fullWidth = false, disabled = false, className, ...props }, ref) => {
  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    outline: 'btn-outline',
    ghost: 'btn-ghost',
    danger: 'btn-danger',
  };
  const sizes = { sm: 'px-3 py-2 text-xs', md: 'px-4 py-2.5 text-sm', lg: 'px-6 py-3 text-base' };

  return (
    <button ref={ref} className={cn('btn', variants[variant], sizes[size], fullWidth && 'w-full', className)} disabled={disabled || isLoading} {...props}>
      {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
});

Button.displayName = 'Button';

export { Button };
export default Button;