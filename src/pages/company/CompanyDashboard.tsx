/**
 * Company Dashboard
 * Allows companies to view their problems and submissions
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { DifficultyBadge } from '@/components/common/DifficultyBadge';
import { RewardBadge } from '@/components/common/RewardBadge';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { mockProblems, mockSolutions } from '@/data/mockData';
import {
  Plus,
  Building2,
  FileText,
  Users,
  ChevronRight,
  Calendar,
  Clock,
  BarChart3
} from 'lucide-react';
import AnalyticsDashboard from './AnalyticsDashboard';

export default function CompanyDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'problems' | 'submissions' | 'analytics'>('problems');

  // Filter problems to show only company's problems (mock: show first 3)
  const companyProblems = mockProblems.slice(0, 3);

  // Filter submissions for company's problems
  const companySubmissions = mockSolutions;

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      <Navbar />

      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-primary" />
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                  Company Dashboard
                </h1>
              </div>
              <p className="text-muted-foreground">
                Manage your problems and review submissions
              </p>
            </div>

            <div className="flex gap-2">
              <Button asChild variant="outline" size="lg">
                <Link to="/company/solutions-review">
                  <Calendar className="w-5 h-5 mr-2" />
                  Weekly Review
                </Link>
              </Button>
              <Button asChild size="lg">
                <Link to="/company/post-problem">
                  <Plus className="w-5 h-5 mr-2" />
                  Post New Problem
                </Link>
              </Button>
            </div>
          </div>

          {/* Stats cards */}
          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            <div className="bg-card rounded-xl p-5 shadow-card border border-border/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{companyProblems.length}</p>
                  <p className="text-sm text-muted-foreground">Posted Problems</p>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-xl p-5 shadow-card border border-border/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Users className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{companySubmissions.length}</p>
                  <p className="text-sm text-muted-foreground">Submissions</p>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-xl p-5 shadow-card border border-border/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {companyProblems.filter(p => p.status === 'open').length}
                  </p>
                  <p className="text-sm text-muted-foreground">Open Problems</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setActiveTab('problems')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'problems'
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:text-foreground'
                }`}
            >
              My Problems
            </button>
            <button
              onClick={() => setActiveTab('submissions')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'submissions'
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:text-foreground'
                }`}
            >
              Submissions
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === 'analytics'
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:text-foreground'
                }`}
            >
              <BarChart3 className="w-4 h-4" />
              Analytics
            </button>
          </div>

          {/* Content */}
          {activeTab === 'analytics' ? (
            <AnalyticsDashboard />
          ) : activeTab === 'problems' ? (
            // Problems list
            <div className="space-y-4">
              {companyProblems.map((problem, index) => (
                <div
                  key={problem.id}
                  className="bg-card rounded-xl p-5 shadow-card border border-border/50 hover-lift animate-fade-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded">
                          {problem.category}
                        </span>
                        <DifficultyBadge difficulty={problem.difficulty} />
                        <RewardBadge amount={problem.reward} size="sm" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-1">
                        {problem.title}
                      </h3>
                      <p className="text-sm text-muted-foreground flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5" />
                        Posted {new Date(problem.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    <Link
                      to={`/company/problem/${problem.id}`}
                      className="inline-flex items-center text-sm font-medium text-primary hover:underline"
                    >
                      View Details
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </div>
              ))}

              {companyProblems.length === 0 && (
                <div className="text-center py-12">
                  <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                  <h3 className="font-semibold text-foreground mb-1">No problems yet</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Start by posting your first problem
                  </p>
                  <Button asChild>
                    <Link to="/company/post-problem">Post a Problem</Link>
                  </Button>
                </div>
              )}
            </div>
          ) : (
            // Submissions list
            <div className="space-y-4">
              {companySubmissions.map((submission, index) => {
                const problem = mockProblems.find(p => p.id === submission.problemId);
                return (
                  <div
                    key={submission.id}
                    className="bg-card rounded-xl p-5 shadow-card border border-border/50 animate-fade-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${submission.status === 'pending'
                            ? 'bg-amber-100 text-amber-700'
                            : submission.status === 'accepted'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                            }`}>
                            {submission.status.charAt(0).toUpperCase() + submission.status.slice(1)}
                          </span>
                        </div>
                        <h3 className="font-semibold text-foreground mb-1">
                          {problem?.title || 'Unknown Problem'}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          Submitted by <span className="font-medium">{submission.solverName}</span>
                          {' '}on {new Date(submission.submittedAt).toLocaleDateString()}
                        </p>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {submission.content}
                        </p>
                      </div>

                      {submission.status === 'pending' && (
                        <div className="flex gap-2">
                          <Button size="sm" variant="default">
                            Accept
                          </Button>
                          <Button size="sm" variant="outline">
                            Reject
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {companySubmissions.length === 0 && (
                <div className="text-center py-12">
                  <Users className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                  <h3 className="font-semibold text-foreground mb-1">No submissions yet</h3>
                  <p className="text-muted-foreground text-sm">
                    Submissions will appear here when solvers respond to your problems
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
