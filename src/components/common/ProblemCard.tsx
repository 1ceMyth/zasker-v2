/**
 * Problem Card Component
 * Displays a problem summary in a card format
 */

import { Link } from 'react-router-dom';
import { Problem } from '@/types';
import { DifficultyBadge } from './DifficultyBadge';
import { RewardBadge } from './RewardBadge';
import { Building2, Calendar, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProblemCardProps {
  problem: Problem;
  linkTo: string;
  className?: string;
}

export function ProblemCard({ problem, linkTo, className }: ProblemCardProps) {
  return (
    <Link
      to={linkTo}
      className={cn(
        'block bg-card rounded-xl p-5 shadow-card border border-border/50',
        'hover-lift hover:shadow-glow hover:border-primary/40 group transition-all duration-300',
        className
      )}
    >
      {/* Header with category and reward */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-md">
          {problem.category}
        </span>
        <RewardBadge amount={problem.reward} size="sm" />
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
        {problem.title}
      </h3>

      {/* Description preview */}
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
        {problem.description}
      </p>

      {/* Footer with meta info */}
      <div className="flex items-center justify-between pt-3 border-t border-border/50">
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          {/* Company */}
          <span className="flex items-center gap-1">
            <Building2 className="w-3.5 h-3.5" />
            {problem.companyName}
          </span>
          {/* Date */}
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {new Date(problem.createdAt).toLocaleDateString()}
          </span>
        </div>

        {/* Difficulty badge */}
        <DifficultyBadge difficulty={problem.difficulty} />
      </div>

      {/* View arrow - appears on hover */}
      <div className="mt-3 flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
        View Details
        <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
}
