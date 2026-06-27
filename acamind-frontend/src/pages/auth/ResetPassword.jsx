import { Button } from '@/components/common/Button';
import Card from '@/components/common/Card';
import Input from '@/components/common/Input';
import { useToast } from '@/components/common/Toast';
import { authService } from '@/services/authService';
import { AlertCircle, ArrowLeft, CheckCircle, KeyRound, Lock, Mail } from 'lucide-react';
import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

const ResetPassword = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const [searchParams] = useSearchParams();

  const token = searchParams.get('token') || '';
  const emailFromLink = searchParams.get('email') || '';

  const [email, setEmail] = useState(emailFromLink);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!token) {
      const message = 'Invalid or missing reset token. Please request a new link.';
      setError(message);
      toast.error(message);
      return;
    }

    if (password.length < 8) {
      const message = 'Password must be at least 8 characters';
      setError(message);
      toast.error(message);
      return;
    }

    if (password !== confirmPassword) {
      const message = 'Passwords do not match';
      setError(message);
      toast.error(message);
      return;
    }

    setLoading(true);

    try {
      await authService.resetPassword({
        token,
        email,
        password,
        passwordConfirmation: confirmPassword,
      });
      toast.success('Your password has been reset.');
      setSuccess(true);
    } catch (err) {
      const message = err.response?.data?.message
        || err.response?.data?.errors?.email?.[0]
        || 'Could not reset your password. Please try again.';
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
          <h1 className="text-2xl font-bold text-dark-900 dark:text-dark-100 mb-2">Password Reset</h1>
          <p className="text-dark-500 dark:text-dark-400 mb-6">
            Your password has been updated successfully. You can now sign in with your new password.
          </p>
          <Button variant="primary" fullWidth onClick={() => navigate('/login')}>
            Back to Login
          </Button>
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
          <h1 className="text-3xl font-bold text-dark-900 dark:text-dark-100">Set a New Password</h1>
          <p className="text-dark-500 dark:text-dark-400 mt-2">
            Choose a strong password for your account
          </p>
        </div>

        <Card padding="large">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Email Address"
              type="email"
              icon={Mail}
              placeholder="Your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              label="New Password"
              type="password"
              icon={Lock}
              placeholder="Enter a new password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Input
              label="Confirm New Password"
              type="password"
              icon={Lock}
              placeholder="Re-enter your new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            {error && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-danger-50 text-danger-700 text-sm">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <Button type="submit" fullWidth isLoading={loading}>
              <KeyRound className="w-4 h-4" />
              Reset Password
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default ResetPassword;
