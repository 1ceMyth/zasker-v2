/**
 * Post Problem Page
 * Form for companies to create new problems
 */

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { categories } from '@/data/mockData';
import { Category, Difficulty } from '@/types';
import { 
  ArrowLeft, 
  FileText, 
  Tag, 
  BarChart, 
  DollarSign,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export default function PostProblemPage() {
  const navigate = useNavigate();

  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Category>('Web Development');
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [reward, setReward] = useState(50);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!title.trim()) {
      setError('Please enter a problem title');
      return;
    }
    if (!description.trim()) {
      setError('Please enter a problem description');
      return;
    }
    if (description.length < 50) {
      setError('Description should be at least 50 characters');
      return;
    }

    setSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setSuccess(true);
    setSubmitting(false);

    // Redirect after success
    setTimeout(() => {
      navigate('/company/dashboard');
    }, 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      <Navbar />

      <main className="flex-1 py-8">
        <div className="container mx-auto px-4 max-w-2xl">
          {/* Back link */}
          <Link
            to="/company/dashboard"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>

          {/* Form card */}
          <div className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden animate-scale-in">
            {/* Header */}
            <div className="p-6 md:p-8 border-b border-border/50">
              <h1 className="text-2xl font-bold text-foreground mb-2">
                Post a New Problem
              </h1>
              <p className="text-muted-foreground">
                Describe your challenge and set a reward for solvers
              </p>
            </div>

            {/* Success message */}
            {success ? (
              <div className="p-8 text-center">
                <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  Problem Posted Successfully!
                </h2>
                <p className="text-muted-foreground">
                  Redirecting to dashboard...
                </p>
              </div>
            ) : (
              /* Form */
              <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
                {/* Error message */}
                {error && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    {error}
                  </div>
                )}

                {/* Title field */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                    <FileText className="w-4 h-4 text-primary" />
                    Problem Title
                  </label>
                  <Input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Build a Responsive Landing Page"
                    maxLength={100}
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    {title.length}/100 characters
                  </p>
                </div>

                {/* Description field */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                    <FileText className="w-4 h-4 text-primary" />
                    Problem Description
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the problem in detail. Include requirements, expected deliverables, and any specific technologies or constraints..."
                    rows={6}
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Minimum 50 characters. Be detailed and clear.
                  </p>
                </div>

                {/* Category and Difficulty row */}
                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Category */}
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                      <Tag className="w-4 h-4 text-primary" />
                      Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as Category)}
                      className="w-full h-10 px-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  {/* Difficulty */}
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                      <BarChart className="w-4 h-4 text-primary" />
                      Difficulty
                    </label>
                    <select
                      value={difficulty}
                      onChange={(e) => setDifficulty(e.target.value as Difficulty)}
                      className="w-full h-10 px-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring capitalize"
                    >
                      <option value="easy">Easy</option>
                      <option value="medium">Medium</option>
                      <option value="hard">Hard</option>
                    </select>
                  </div>
                </div>

                {/* Reward field */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                    <DollarSign className="w-4 h-4 text-accent" />
                    Reward Amount: ${reward}
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    step="5"
                    value={reward}
                    onChange={(e) => setReward(parseInt(e.target.value))}
                    className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-accent"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>$10 (Easy tasks)</span>
                    <span>$100 (Complex projects)</span>
                  </div>
                </div>

                {/* Submit button */}
                <div className="pt-4">
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full"
                    disabled={submitting}
                  >
                    {submitting ? 'Posting...' : 'Post Problem'}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
