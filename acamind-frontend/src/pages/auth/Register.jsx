import { Button } from '@/components/common/Button';
import Card from '@/components/common/Card';
import Input from '@/components/common/Input';
import { useToast } from '@/components/common/Toast';
import { useAuth } from '@/context/AuthContext';
import { ArrowLeft, IdCard, Lock, Mail, User } from 'lucide-react';
import { useState } from 'react';

const Register = () => {
  const { register } = useAuth();
  const toast = useToast();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    studentId: '',
    password: '',
    passwordConfirmation: '',
    level: 'O_LEVEL',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.studentId.trim()) {
      newErrors.studentId = 'Student ID is required';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    
if (formData.password !== formData.passwordConfirmation) {
      newErrors.passwordConfirmation = 'Passwords do not match';
    }

    if (!formData.level) {
      newErrors.level = 'Level is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess(false);
    
    if (!validate()) return;
    
    setLoading(true);
    const result = await register(formData);
    
    if (!result.success) {
      if (result.errors) {
        // Backend validation errors
        const backendErrors = {};
        Object.entries(result.errors).forEach(([key, value]) => {
          backendErrors[key] = Array.isArray(value) ? value[0] : value;
        });
        setErrors(backendErrors);
      } else {
        setErrors({ general: result.error });
      }
      toast.error(result.error || 'Registration failed.');
    } else {
      toast.success('Account created successfully.');
      setSuccess(true);
    }
    
    setLoading(false);
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-50 dark:bg-dark-950 px-4">
        <Card padding="large" className="w-full max-w-md text-center">
          <div className="w-16 h-16 bg-secondary-100 dark:bg-secondary-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-secondary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-dark-900 dark:text-dark-100 mb-2">Account Created!</h2>
          <p className="text-dark-500 dark:text-dark-400 mb-6">
            Your AcaMind account has been created successfully. You can now sign in.
          </p>
          <Button variant="primary" fullWidth onClick={() => window.location.href = '/login'}>
            Go to Login
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-50 dark:bg-dark-950 px-4 py-8">
      <div className="w-full max-w-md">
        {/* Back to Login */}
        <a href="/login" className="inline-flex items-center gap-2 text-dark-500 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back to Login</span>
        </a>

        <div className="text-center mb-8">
          <img src="/logo.svg" alt="AcaMind" className="w-16 h-16 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-dark-900 dark:text-dark-100">Create Account</h1>
          <p className="text-dark-500 dark:text-dark-400 mt-2">Join AcaMind and start learning</p>
        </div>

        <Card padding="large">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <Input
              label="Full Name"
              name="fullName"
              type="text"
              icon={User}
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              error={errors.fullName}
              required
            />

            {/* Email */}
            <Input
              label="Email"
              name="email"
              type="email"
              icon={Mail}
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              required
            />

            {/* Student ID */}
            <Input
              label="Student ID"
              name="studentId"
              type="text"
              icon={IdCard}
              placeholder="Enter your student ID"
              value={formData.studentId}
              onChange={handleChange}
              error={errors.studentId}
              required
            />

            {/* Password */}
            <Input
              label="Password"
              name="password"
              type="password"
              icon={Lock}
              placeholder="Create a password (min 8 characters)"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              helperText="Must be at least 8 characters"
              required
            />

            {/* Confirm Password */}
            <Input
              label="Confirm Password"
              name="passwordConfirmation"
              type="password"
              icon={Lock}
              placeholder="Confirm your password"
              value={formData.passwordConfirmation}
              onChange={handleChange}
              error={errors.passwordConfirmation}
              required
            />

            {/* Level Selection */}
            <div>
              <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                Level <span className="text-danger-500">*</span>
              </label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="level"
                    value="O_LEVEL"
                    checked={formData.level === 'O_LEVEL'}
                    onChange={handleChange}
                    className="w-4 h-4 text-primary-600 border-dark-300 focus:ring-primary-500"
                  />
                  <span className="text-sm text-dark-700 dark:text-dark-300">O-Level</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="level"
                    value="A_LEVEL"
                    checked={formData.level === 'A_LEVEL'}
                    onChange={handleChange}
                    className="w-4 h-4 text-primary-600 border-dark-300 focus:ring-primary-500"
                  />
                  <span className="text-sm text-dark-700 dark:text-dark-300">A-Level</span>
                </label>
              </div>
              {errors.level && (
                <p className="mt-1 text-sm text-danger-600">{errors.level}</p>
              )}
            </div>

            {/* General Error */}
            {errors.general && (
              <div className="p-3 rounded-lg bg-danger-50 text-danger-700 text-sm">
                {errors.general}
              </div>
            )}

            {/* Submit Button */}
            <Button type="submit" fullWidth isLoading={loading}>
              Create Account
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-dark-500 dark:text-dark-400 text-sm">
              Already have an account?{' '}
              <a href="/login" className="text-primary-600 hover:text-primary-700 font-medium">
                Sign in
              </a>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Register;