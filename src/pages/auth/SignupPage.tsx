/**
 * Signup Page
 * Handles new user registration with role selection
 */

import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { UserRole } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Lock, User, Users, Building2, AlertCircle, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SignupPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { signup } = useAuth();

  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('solver');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Set role from URL param if present
  useEffect(() => {
    const roleParam = searchParams.get('role');
    if (roleParam === 'company' || roleParam === 'solver') {
      setRole(roleParam);
    }
  }, [searchParams]);

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Basic validation
    if (!name || !email || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      const success = await signup(email, password, name, role);
      if (success) {
        // Redirect to appropriate dashboard
        if (role === 'company') {
          navigate('/company/dashboard');
        } else {
          navigate('/solver/dashboard');
        }
      } else {
        setError('Failed to create account. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-transparent px-4 py-12 relative overflow-hidden">
      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-glow">
            <span className="text-2xl font-bold text-white leading-none">Z</span>
          </div>
          <span className="text-3xl font-extrabold tracking-tight text-foreground">Zasker</span>
        </Link>

        {/* Signup Card */}
        <div className="bg-card rounded-2xl shadow-card border border-border/50 p-8 animate-scale-in">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-foreground mb-2">Create Account</h1>
            <p className="text-muted-foreground">Join Zasker and start your journey</p>
          </div>

          {/* Error message */}
          {error && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 text-destructive text-sm mb-6">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          {/* Role selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-foreground mb-3">
              I want to join as
            </label>
            <div className="grid grid-cols-2 gap-3">
              {/* Solver option */}
              <button
                type="button"
                onClick={() => setRole('solver')}
                className={cn(
                  'p-4 rounded-xl border-2 transition-all text-left',
                  role === 'solver'
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <Users className={cn('w-5 h-5', role === 'solver' ? 'text-primary' : 'text-muted-foreground')} />
                  {role === 'solver' && <Check className="w-4 h-4 text-primary" />}
                </div>
                <div className="font-medium text-foreground">Solver</div>
                <div className="text-xs text-muted-foreground">Solve problems, earn rewards</div>
              </button>

              {/* Company option */}
              <button
                type="button"
                onClick={() => setRole('company')}
                className={cn(
                  'p-4 rounded-xl border-2 transition-all text-left',
                  role === 'company'
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <Building2 className={cn('w-5 h-5', role === 'company' ? 'text-primary' : 'text-muted-foreground')} />
                  {role === 'company' && <Check className="w-4 h-4 text-primary" />}
                </div>
                <div className="font-medium text-foreground">Company</div>
                <div className="text-xs text-muted-foreground">Post problems, find solutions</div>
              </button>
            </div>
          </div>

          {/* Signup form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name field */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                {role === 'company' ? 'Company Name' : 'Full Name'}
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={role === 'company' ? 'Acme Inc.' : 'John Doe'}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Email field */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="pl-10"
                />
              </div>
            </div>

            {/* Password field */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="pl-10"
                />
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                At least 6 characters
              </p>
            </div>

            {/* Submit button */}
            <Button
              type="submit"
              className="w-full"
              size="lg"
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </Button>
          </form>

          {/* Login link */}
          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
