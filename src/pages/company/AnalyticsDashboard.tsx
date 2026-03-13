
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell
} from 'recharts';
import {
    TrendingUp,
    Users,
    Eye,
    CheckCircle,
    Clock,
    ArrowUpRight,
    ArrowDownRight
} from 'lucide-react';
import { mockCompanyAnalytics } from '@/data/mockData';

const AnalyticsDashboard = () => {
    const {
        totalViews,
        totalSubmissions,
        activeProblems,
        acceptanceRate,
        viewsOverTime,
        categoryDistribution
    } = mockCompanyAnalytics;

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatsCard
                    title="Total Views"
                    value={totalViews}
                    icon={<Eye className="w-4 h-4 text-blue-500" />}
                    trend="+12%"
                    trendUp={true}
                />
                <StatsCard
                    title="Total Submissions"
                    value={totalSubmissions}
                    icon={<Users className="w-4 h-4 text-green-500" />}
                    trend="+5%"
                    trendUp={true}
                />
                <StatsCard
                    title="Active Problems"
                    value={activeProblems}
                    icon={<Clock className="w-4 h-4 text-orange-500" />}
                    trend="Same"
                    trendUp={true} // Neutral
                />
                <StatsCard
                    title="Acceptance Rate"
                    value={`${acceptanceRate}%`}
                    icon={<CheckCircle className="w-4 h-4 text-purple-500" />}
                    trend="-2%"
                    trendUp={false}
                />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Main Activity Chart */}
                <div className="lg:col-span-2 bg-card rounded-xl p-6 shadow-sm border border-border/50">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-lg font-semibold">Activity Overview</h3>
                            <p className="text-sm text-muted-foreground">Views vs Submissions over the last 7 days</p>
                        </div>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={viewsOverTime}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e5e5" />
                                <XAxis
                                    dataKey="date"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 12, fill: '#888' }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 12, fill: '#888' }}
                                />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="views"
                                    stroke="#3b82f6"
                                    strokeWidth={3}
                                    dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }}
                                    activeDot={{ r: 6 }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="submissions"
                                    stroke="#10b981"
                                    strokeWidth={3}
                                    dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }}
                                    activeDot={{ r: 6 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Category Distribution */}
                <div className="bg-card rounded-xl p-6 shadow-sm border border-border/50">
                    <h3 className="text-lg font-semibold mb-2">Category Distribution</h3>
                    <p className="text-sm text-muted-foreground mb-6">Problems by category</p>

                    <div className="h-[250px] w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={categoryDistribution}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {categoryDistribution.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                        {/* Center Text */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-2xl font-bold">{totalViews}</span>
                            <span className="text-xs text-muted-foreground">Total Views</span>
                        </div>
                    </div>

                    {/* Legend */}
                    <div className="mt-4 space-y-2">
                        {categoryDistribution.map((entry, index) => (
                            <div key={index} className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                                    <span>{entry.name}</span>
                                </div>
                                <span className="font-medium">{entry.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

interface StatsCardProps {
    title: string;
    value: string | number;
    icon: React.ReactNode;
    trend: string;
    trendUp: boolean;
}

const StatsCard = ({ title, value, icon, trend, trendUp }: StatsCardProps) => (
    <div className="bg-card rounded-xl p-5 shadow-sm border border-border/50">
        <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-muted rounded-lg">
                {icon}
            </div>
            <div className={`flex items-center text-xs font-medium px-2 py-1 rounded-full ${trendUp ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                {trendUp ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                {trend}
            </div>
        </div>
        <div className="space-y-1">
            <h4 className="text-sm text-muted-foreground font-medium">{title}</h4>
            <p className="text-2xl font-bold">{value}</p>
        </div>
    </div>
);

export default AnalyticsDashboard;
