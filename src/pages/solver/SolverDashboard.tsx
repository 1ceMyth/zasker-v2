/**
 * Solver Dashboard
 * Lists available problems with filtering options
 */

import { useState, useMemo } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProblemCard } from '@/components/common/ProblemCard';
import { FilterBar } from '@/components/common/FilterBar';
import { mockProblems } from '@/data/mockData';
import { ProblemFilters } from '@/types';
import { Search, Briefcase } from 'lucide-react';

export default function SolverDashboard() {
  // Search state
  const [searchQuery, setSearchQuery] = useState('');

  // Filter state with default values
  const [filters, setFilters] = useState<ProblemFilters>({
    category: 'all',
    difficulty: 'all',
    minReward: 10,
    maxReward: 100,
  });

  // Filter and search problems
  const filteredProblems = useMemo(() => {
    return mockProblems.filter((problem) => {
      // Only show open problems
      if (problem.status !== 'open') return false;

      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch = 
          problem.title.toLowerCase().includes(query) ||
          problem.description.toLowerCase().includes(query) ||
          problem.category.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }

      // Category filter
      if (filters.category !== 'all' && problem.category !== filters.category) {
        return false;
      }

      // Difficulty filter
      if (filters.difficulty !== 'all' && problem.difficulty !== filters.difficulty) {
        return false;
      }

      // Reward range filter
      if (problem.reward < filters.minReward || problem.reward > filters.maxReward) {
        return false;
      }

      return true;
    });
  }, [searchQuery, filters]);

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      <Navbar />

      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-primary" />
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                Available Problems
              </h1>
            </div>
            <p className="text-muted-foreground">
              Browse challenges and submit your solutions to earn rewards
            </p>
          </div>

          {/* Search bar */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search problems by title, description, or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-12 pr-4 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring shadow-sm"
            />
          </div>

          {/* Filters */}
          <FilterBar filters={filters} onFilterChange={setFilters} />

          {/* Results count */}
          <div className="mb-6 text-sm text-muted-foreground">
            Showing <span className="font-medium text-foreground">{filteredProblems.length}</span> problems
          </div>

          {/* Problem grid */}
          {filteredProblems.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProblems.map((problem, index) => (
                <div 
                  key={problem.id} 
                  className="animate-fade-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <ProblemCard
                    problem={problem}
                    linkTo={`/solver/problem/${problem.id}`}
                  />
                </div>
              ))}
            </div>
          ) : (
            // Empty state
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                No problems found
              </h3>
              <p className="text-muted-foreground">
                Try adjusting your filters or search query
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
