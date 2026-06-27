import React from 'react';
import { cn } from '@/utils/cn';

const Card = React.forwardRef(({ children, className, hover = false, padding = 'normal', ...props }, ref) => {
  const paddings = { none: '', small: 'p-4', normal: 'p-6', large: 'p-8' };
  return (
    <div ref={ref} className={cn('card', paddings[padding], hover && 'hover:shadow-lg hover:-translate-y-0.5 transition-all', className)} {...props}>
      {children}
    </div>
  );
});

Card.displayName = 'Card';

export { Card };
export default Card;