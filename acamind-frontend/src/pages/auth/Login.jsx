import { Button } from '@/components/common/Button';
import Card from '@/components/common/Card';
import Input from '@/components/common/Input';
import { useToast } from '@/components/common/Toast';
import { useAuth } from '@/context/AuthContext';
import { Lock, Mail } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    const result = await login(email, password);
    if (result.success) {
      toast.success('Signed in successfully!');
      // Redirect based on user role
      const redirectPath = result.user?.role === 'admin' ? '/admin/dashboard' : '/dashboard';
      setTimeout(() => navigate(redirectPath), 500);
    } else {
      setError(result.error);
      toast.error(result.error || 'Unable to sign in.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-50 dark:bg-dark-950 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <img src="/logo.svg" alt="AcaMind" className="w-16 h-16 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-dark-900 dark:text-dark-100">Welcome to AcaMind</h1>
          <p className="text-dark-500 dark:text-dark-400 mt-2">Sign in to continue learning</p>
        </div>

        <Card padding="large">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Email"
              type="email"
              icon={Mail}
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              label="Password"
              type="password"
              icon={Lock}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && (
              <div className="p-3 rounded-lg bg-danger-50 text-danger-700 text-sm">
                {error}
              </div>
            )}

            <Button type="submit" fullWidth isLoading={loading}>
              Sign In
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-dark-500 dark:text-dark-400 text-sm">
              Don't have an account?{' '}
              <a href="/register" className="text-primary-600 hover:text-primary-700 font-medium">
                Create one
              </a>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Login;