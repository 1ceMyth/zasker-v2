
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SolverAnalytics } from "@/types";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

interface AnalyticsChartsProps {
    analytics: SolverAnalytics;
}

const AnalyticsCharts = ({ analytics }: AnalyticsChartsProps) => {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4 hover-lift hover:shadow-glow hover:border-primary/40 transition-all duration-300">
                <CardHeader>
                    <CardTitle>Earnings Overview</CardTitle>
                    <CardDescription>
                        Your daily earnings over the last 30 days
                    </CardDescription>
                </CardHeader>
                <CardContent className="pl-2">
                    <ResponsiveContainer width="100%" height={350}>
                        <BarChart data={analytics.earningsHistory}>
                            <XAxis
                                dataKey="date"
                                stroke="#888888"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                stroke="#888888"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(value) => `$${value}`}
                            />
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <Tooltip
                                cursor={{ fill: 'transparent' }}
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                            />
                            <Bar dataKey="amount" fill="#adfa1d" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
            <Card className="col-span-3 hover-lift hover:shadow-glow hover:border-primary/40 transition-all duration-300">
                <CardHeader>
                    <CardTitle>Category Performance</CardTitle>
                    <CardDescription>
                        Problems solved by category
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {analytics.categoryPerformance.map((item) => (
                            <div key={item.name} className="flex items-center">
                                <div className="w-full space-y-1">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium">{item.name}</span>
                                        <span className="text-sm text-muted-foreground">{item.solved} solved</span>
                                    </div>
                                    <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
                                        <div
                                            className="h-full bg-primary transition-all"
                                            style={{ width: `${(item.solved / analytics.problemsSolved) * 100}%` }}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default AnalyticsCharts;
