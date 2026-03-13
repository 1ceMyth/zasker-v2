
import { useState, useMemo } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { mockProblems, mockSolutions } from '@/data/mockData';
import { Solution } from '@/types';
import {
    ArrowLeft,
    Calendar,
    Trophy,
    CheckCircle2,
    XCircle,
    Clock,
    MessageSquare
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function SolutionsReviewPage() {
    const [solutions, setSolutions] = useState<Solution[]>(mockSolutions);

    // Filter for last 7 days
    const weeklySolutions = useMemo(() => {
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

        return solutions.filter(s => {
            const submitDate = new Date(s.submittedAt);
            return submitDate >= oneWeekAgo;
        });
    }, [solutions]);

    // Group by problem
    const groupedSolutions = useMemo(() => {
        const groups: Record<string, Solution[]> = {};
        weeklySolutions.forEach(s => {
            if (!groups[s.problemId]) {
                groups[s.problemId] = [];
            }
            groups[s.problemId].push(s);
        });
        return groups;
    }, [weeklySolutions]);

    const handleSetBestSolution = (solutionId: string, problemId: string) => {
        setSolutions(prev => prev.map(s => {
            // If it's the target solution, toggle best status
            if (s.id === solutionId) {
                return { ...s, isBestSolution: true, status: 'accepted' };
            }
            // If it's another solution for the SAME problem, remove best status (only one best allowed)
            if (s.problemId === problemId && s.id !== solutionId) {
                return { ...s, isBestSolution: false };
            }
            return s;
        }));
        toast.success("Marked as Best Solution!");
    };

    return (
        <div className="min-h-screen flex flex-col bg-muted/30">
            <Navbar />
            <main className="flex-1 py-8">
                <div className="container mx-auto px-4">
                    <Link
                        to="/company/dashboard"
                        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Dashboard
                    </Link>

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2">
                                <Trophy className="text-yellow-500" /> Weekly Solutions Review
                            </h1>
                            <p className="text-muted-foreground mt-1">
                                Review submissions from the last 7 days and select the best solutions.
                            </p>
                        </div>
                    </div>

                    {Object.keys(groupedSolutions).length === 0 ? (
                        <div className="text-center py-16 bg-card rounded-xl border border-border/50 shadow-sm">
                            <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                            <h3 className="font-semibold text-foreground mb-1">No recent submissions</h3>
                            <p className="text-muted-foreground text-sm">
                                There are no solutions submitted in the last 7 days.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-8">
                            {Object.entries(groupedSolutions).map(([problemId, problemSolutions]) => {
                                const problem = mockProblems.find(p => p.id === problemId);
                                if (!problem) return null;

                                return (
                                    <Card key={problemId} className="shadow-md border-border/60">
                                        <CardHeader className="bg-muted/30 pb-4">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <Badge variant="outline" className="mb-2">{problem.category}</Badge>
                                                    <CardTitle className="text-xl">{problem.title}</CardTitle>
                                                    <CardDescription className="line-clamp-1 mt-1">{problem.description}</CardDescription>
                                                </div>
                                                <Badge variant="secondary" className="ml-2 whitespace-nowrap">
                                                    {problemSolutions.length} New Submission{problemSolutions.length !== 1 ? 's' : ''}
                                                </Badge>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="p-0">
                                            <div className="divide-y divide-border/50">
                                                {problemSolutions.map((solution) => (
                                                    <div
                                                        key={solution.id}
                                                        className={`p-6 transition-colors ${solution.isBestSolution ? 'bg-yellow-50/50 dark:bg-yellow-900/10' : 'hover:bg-muted/20'}`}
                                                    >
                                                        <div className="flex flex-col lg:flex-row gap-6">
                                                            <div className="flex-1 space-y-3">
                                                                <div className="flex items-center justify-between">
                                                                    <div className="flex items-center gap-2">
                                                                        <span className="font-semibold text-foreground">{solution.solverName}</span>
                                                                        <span className="text-sm text-muted-foreground">• {new Date(solution.submittedAt).toLocaleDateString()}</span>
                                                                    </div>
                                                                    {solution.isBestSolution && (
                                                                        <Badge className="bg-yellow-500 hover:bg-yellow-600 text-white gap-1">
                                                                            <Trophy className="w-3 h-3" /> Best Solution
                                                                        </Badge>
                                                                    )}
                                                                </div>
                                                                <div className="p-4 bg-muted/30 rounded-lg text-sm text-foreground/90 font-mono">
                                                                    {solution.content}
                                                                </div>
                                                            </div>
                                                            <div className="flex lg:flex-col gap-2 justify-center lg:justify-start min-w-[140px]">
                                                                {!solution.isBestSolution && (
                                                                    <Button
                                                                        onClick={() => handleSetBestSolution(solution.id, solution.problemId)}
                                                                        variant="outline"
                                                                        className="w-full gap-2 border-yellow-200 hover:bg-yellow-50 hover:text-yellow-700 dark:border-yellow-900 dark:hover:bg-yellow-900/20"
                                                                    >
                                                                        <Trophy className="w-4 h-4" /> Pick as Best
                                                                    </Button>
                                                                )}
                                                                <div className="flex gap-2 w-full">
                                                                    <Button size="sm" variant="ghost" className="flex-1 text-green-600 hover:text-green-700 hover:bg-green-50">
                                                                        <CheckCircle2 className="w-4 h-4" />
                                                                    </Button>
                                                                    <Button size="sm" variant="ghost" className="flex-1 text-red-600 hover:text-red-700 hover:bg-red-50">
                                                                        <XCircle className="w-4 h-4" />
                                                                    </Button>
                                                                    <Button size="sm" variant="ghost" className="flex-1">
                                                                        <MessageSquare className="w-4 h-4" />
                                                                    </Button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </CardContent>
                                    </Card>
                                );
                            })}
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
}
