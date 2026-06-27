import React from 'react';
import { cn } from '@/utils/cn';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';

const Input = React.forwardRef(({ label, error, helperText, type = 'text', icon: Icon, className, ...props }, ref) => {
  const [showPassword, setShowPassword] = React.useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className={cn('w-full', className)}>
      {label && <label className="label">{label}{props.required && <span className="text-danger-500 ml-1">*</span>}</label>}
      <div className="relative">
        {Icon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-400"><Icon className="w-5 h-5" /></div>}
        <input ref={ref} type={inputType} className={cn('input', Icon && 'pl-11', isPassword && 'pr-11', error && 'input-error')} {...props} />
        {isPassword && (
          <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-600" tabIndex={-1}>
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        )}
      </div>
      {error && <div className="flex items-center gap-1.5 mt-1.5 text-danger-600 text-sm"><AlertCircle className="w-4 h-4 shrink-0" /><span>{error}</span></div>}
      {helperText && !error && <p className="mt-1.5 text-dark-500 text-sm">{helperText}</p>}
    </div>
  );
});

Input.displayName = 'Input';

export { Input };
export default Input;