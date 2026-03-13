/**
 * Filter Bar Component
 * Provides filtering options for problem listings
 */

import { Category, Difficulty, ProblemFilters } from '@/types';
import { categories } from '@/data/mockData';
import { Filter, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface FilterBarProps {
  filters: ProblemFilters;
  onFilterChange: (filters: ProblemFilters) => void;
}

export function FilterBar({ filters, onFilterChange }: FilterBarProps) {
  // Difficulty options
  const difficulties: (Difficulty | 'all')[] = ['all', 'easy', 'medium', 'hard'];

  // Check if any filter is active
  const hasActiveFilters = 
    filters.category !== 'all' || 
    filters.difficulty !== 'all' ||
    filters.minReward > 10 ||
    filters.maxReward < 100;

  // Reset all filters
  const resetFilters = () => {
    onFilterChange({
      category: 'all',
      difficulty: 'all',
      minReward: 10,
      maxReward: 100,
    });
  };

  return (
    <div className="bg-card rounded-xl p-4 shadow-card border border-border/50 mb-6">
      <div className="flex items-center gap-2 mb-4">
        <Filter className="w-4 h-4 text-primary" />
        <span className="font-medium text-foreground">Filters</span>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={resetFilters}
            className="ml-auto text-xs text-muted-foreground hover:text-foreground"
          >
            <X className="w-3 h-3 mr-1" />
            Clear all
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Category filter */}
        <div>
          <label className="block text-sm text-muted-foreground mb-1.5">
            Category
          </label>
          <select
            value={filters.category}
            onChange={(e) => onFilterChange({ 
              ...filters, 
              category: e.target.value as Category | 'all' 
            })}
            className="w-full h-10 px-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Difficulty filter */}
        <div>
          <label className="block text-sm text-muted-foreground mb-1.5">
            Difficulty
          </label>
          <select
            value={filters.difficulty}
            onChange={(e) => onFilterChange({ 
              ...filters, 
              difficulty: e.target.value as Difficulty | 'all' 
            })}
            className="w-full h-10 px-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring capitalize"
          >
            {difficulties.map((diff) => (
              <option key={diff} value={diff} className="capitalize">
                {diff === 'all' ? 'All Difficulties' : diff}
              </option>
            ))}
          </select>
        </div>

        {/* Reward range filter */}
        <div>
          <label className="block text-sm text-muted-foreground mb-1.5">
            Reward Range: ${filters.minReward} - ${filters.maxReward}
          </label>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="10"
              max="100"
              value={filters.minReward}
              onChange={(e) => onFilterChange({ 
                ...filters, 
                minReward: parseInt(e.target.value) 
              })}
              className="flex-1 h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <input
              type="range"
              min="10"
              max="100"
              value={filters.maxReward}
              onChange={(e) => onFilterChange({ 
                ...filters, 
                maxReward: parseInt(e.target.value) 
              })}
              className="flex-1 h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
