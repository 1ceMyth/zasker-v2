/**
 * Problem Detail Page
 * Shows full problem details and solution submission form
 */

import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { DifficultyBadge } from '@/components/common/DifficultyBadge';
import { RewardBadge } from '@/components/common/RewardBadge';
import { Button } from '@/components/ui/button';
import { mockProblems } from '@/data/mockData';
import { 
  ArrowLeft, 
  Building2, 
  Calendar, 
  Tag, 
  Send,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export default function ProblemDetailPage() {
  const { id } = useParams<{ id: string }>();
  
  // Find the problem from mock data
  const problem = mockProblems.find((p) => p.id === id);

  // Solution form state
  const [solution, setSolution] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Handle solution submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!solution.trim()) return;

    setSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    setSubmitted(true);
    setSubmitting(false);
  };

  // Problem not found
  if (!problem) {
    return (
      <div className="min-h-screen flex flex-col bg-muted/30">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <AlertCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-foreground mb-2">Problem Not Found</h1>
            <p className="text-muted-foreground mb-6">
              The problem you're looking for doesn't exist.
            </p>
            <Button asChild>
              <Link to="/solver/dashboard">Back to Dashboard</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      <Navbar />

      <main className="flex-1 py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Back link */}
          <Link
            to="/solver/dashboard"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Problems
          </Link>

          {/* Problem card */}
          <div className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden animate-scale-in">
            {/* Header */}
            <div className="p-6 md:p-8 border-b border-border/50">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-lg">
                  {problem.category}
                </span>
                <DifficultyBadge difficulty={problem.difficulty} />
                <RewardBadge amount={problem.reward} size="md" />
              </div>

              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                {problem.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Building2 className="w-4 h-4" />
                  {problem.companyName}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  Posted {new Date(problem.createdAt).toLocaleDateString()}
                </span>
                <span className="flex items-center gap-1.5">
                  <Tag className="w-4 h-4" />
                  {problem.status === 'open' ? 'Open for submissions' : 'Closed'}
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="p-6 md:p-8 border-b border-border/50">
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Problem Description
              </h2>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {problem.description}
              </p>
            </div>

            {/* Solution form */}
            <div className="p-6 md:p-8">
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Submit Your Solution
              </h2>

              {submitted ? (
                // Success message
                <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                  <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-green-700 mb-2">
                    Solution Submitted!
                  </h3>
                  <p className="text-green-600 text-sm">
                    Your solution has been submitted successfully. The company will review it soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Your Solution
                    </label>
                    <textarea
                      value={solution}
                      onChange={(e) => setSolution(e.target.value)}
                      placeholder="Describe your solution in detail. Include any relevant links, code snippets, or explanations..."
                      rows={8}
                      className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                      required
                    />
                    <p className="text-xs text-muted-foreground mt-1.5">
                      Be detailed and clear. Include repository links if applicable.
                    </p>
                  </div>

                  <Button 
                    type="submit" 
                    size="lg"
                    disabled={submitting || !solution.trim()}
                    className="w-full md:w-auto"
                  >
                    {submitting ? (
                      'Submitting...'
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Submit Solution
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
