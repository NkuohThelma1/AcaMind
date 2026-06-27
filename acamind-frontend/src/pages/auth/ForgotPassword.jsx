import { Button } from '@/components/common/Button';
import Card from '@/components/common/Card';
import Input from '@/components/common/Input';
import { useToast } from '@/components/common/Toast';
import { authService } from '@/services/authService';
import { AlertCircle, ArrowLeft, CheckCircle, Mail, Send } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!email.trim()) {
      const message = 'Please enter your email address';
      setError(message);
      toast.error(message);
      return;
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      const message = 'Please enter a valid email address';
      setError(message);
      toast.error(message);
      return;
    }
    
    setLoading(true);

    try {
      await authService.forgotPassword(email);
      toast.success('Password reset link sent to your email.');
      setSuccess(true);
    } catch (err) {
      const message = err.response?.data?.message
        || err.response?.data?.errors?.email?.[0]
        || 'Could not send reset link. Please try again.';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-50 dark:bg-dark-950 px-4">
        <Card padding="large" className="w-full max-w-md text-center">
          <div className="w-16 h-16 bg-secondary-100 dark:bg-secondary-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-secondary-600" />
          </div>
          <h1 className="text-2xl font-bold text-dark-900 dark:text-dark-100 mb-2">Check Your Email</h1>
          <p className="text-dark-500 dark:text-dark-400 mb-6">
            We've sent a password reset link to <strong>{email}</strong>. Please check your inbox and follow the instructions to reset your password.
          </p>
          <div className="bg-dark-50 dark:bg-dark-800 rounded-lg p-4 mb-6 text-left">
            <p className="text-sm text-dark-600 dark:text-dark-400 mb-2">
              <strong>Didn't receive the email?</strong>
            </p>
            <ul className="text-sm text-dark-500 dark:text-dark-400 space-y-1">
              <li>• Check your spam folder</li>
              <li>• Make sure you entered the correct email</li>
              <li>• Wait a few minutes and try again</li>
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <Button variant="outline" fullWidth onClick={() => setSuccess(false)}>
              Try Another Email
            </Button>
            <Button variant="primary" fullWidth onClick={() => navigate('/login')}>
              Back to Login
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-50 dark:bg-dark-950 px-4">
      <div className="w-full max-w-md">
        <button
          onClick={() => navigate('/login')}
          className="inline-flex items-center gap-2 text-dark-500 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back to Login</span>
        </button>

        <div className="text-center mb-8">
          <img src="/logo.svg" alt="AcaMind" className="w-16 h-16 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-dark-900 dark:text-dark-100">Reset Password</h1>
          <p className="text-dark-500 dark:text-dark-400 mt-2">
            Enter your email and we'll send you a reset link
          </p>
        </div>

        <Card padding="large">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Email Address"
              type="email"
              icon={Mail}
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={error}
              required
            />

            {error && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-danger-50 text-danger-700 text-sm">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <Button type="submit" fullWidth isLoading={loading}>
              <Send className="w-4 h-4" />
              Send Reset Link
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-dark-500 dark:text-dark-400">
              Remember your password?{' '}
              <button 
                onClick={() => navigate('/login')}
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Sign in
              </button>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ForgotPassword;