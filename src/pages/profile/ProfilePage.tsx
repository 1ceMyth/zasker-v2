
import { useState } from "react";
import { mockSolverAnalytics } from "@/data/mockData";
import EarningsCard from "@/components/profile/EarningsCard";
import PaymentMethods from "@/components/profile/PaymentMethods";
import AnalyticsCharts from "@/components/profile/AnalyticsCharts";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Github, Linkedin, MapPin, Trophy, CheckCircle2, X, Pencil } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useAuth } from "@/context/AuthContext";
import { Navigate } from "react-router-dom";
import { toast } from "sonner";

const ProfilePage = () => {
    const { user: authUser, updateUser } = useAuth();
    const analytics = mockSolverAnalytics;

    // Edit modal state
    const [isEditing, setIsEditing] = useState(false);
    const [editName, setEditName] = useState('');
    const [editBio, setEditBio] = useState('');
    const [editGithub, setEditGithub] = useState('');
    const [editLinkedIn, setEditLinkedIn] = useState('');
    const [editAvatar, setEditAvatar] = useState('');

    // Redirect company users to their dashboard
    if (authUser?.role === 'company') {
        return <Navigate to="/company/dashboard" replace />;
    }

    // Use auth user; fall back to empty values if not logged in
    const user = authUser!;

    const openEditModal = () => {
        setEditName(user.name || '');
        setEditBio(user.bio || '');
        setEditGithub(user.githubProfile || '');
        setEditLinkedIn(user.linkedInProfile || '');
        setEditAvatar(user.avatar || '');
        setIsEditing(true);
    };

    const handleSave = () => {
        if (!editName.trim()) {
            toast.error("Name cannot be empty");
            return;
        }
        updateUser({
            name: editName.trim(),
            bio: editBio.trim(),
            githubProfile: editGithub.trim(),
            linkedInProfile: editLinkedIn.trim(),
            avatar: editAvatar.trim() || undefined,
        });
        setIsEditing(false);
        toast.success("Profile updated!");
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setEditAvatar(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-gray-50/50">
            <Navbar />
            <main className="flex-1 py-8">
                <div className="container mx-auto px-4 space-y-8">

                    {/* Profile Header */}
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white p-6 rounded-xl shadow-sm border">
                        <div className="flex items-center gap-4">
                            <Avatar className="h-20 w-20 border-2 border-primary/10">
                                <AvatarImage src={user.avatar} alt={user.name} />
                                <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                            </Avatar>
                            <div>
                                <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">
                                    {user.name}
                                </h1>
                                <div className="flex items-center gap-2 text-muted-foreground mt-1">
                                    <span className="capitalize">{user.role}</span>
                                    <span>•</span>
                                    <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> Remote</span>
                                </div>
                                {user.bio && <p className="text-sm text-muted-foreground mt-2 max-w-md">{user.bio}</p>}
                                {/* Social links */}
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {user.githubProfile && (
                                        <a
                                            href={user.githubProfile}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            <Github className="h-3.5 w-3.5" /> GitHub
                                        </a>
                                    )}
                                    {user.linkedInProfile && (
                                        <a
                                            href={user.linkedInProfile}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            <Linkedin className="h-3.5 w-3.5" /> LinkedIn
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            {user.githubProfile && (
                                <Button variant="outline" className="gap-2" onClick={() => window.open(user.githubProfile, '_blank')}>
                                    <Github className="h-4 w-4" /> Github Profile
                                </Button>
                            )}
                            {user.linkedInProfile && (
                                <Button variant="outline" className="gap-2" onClick={() => window.open(user.linkedInProfile, '_blank')}>
                                    <Linkedin className="h-4 w-4" /> LinkedIn
                                </Button>
                            )}
                            <Button onClick={openEditModal} className="gap-2">
                                <Pencil className="h-4 w-4" /> Edit Profile
                            </Button>
                        </div>
                    </div>

                    {/* Stats Overview Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <EarningsCard totalEarnings={user.totalEarnings || 0} paymentMethods={user.paymentMethods} />

                        <div className="grid grid-cols-2 gap-4 col-span-1 md:col-span-2">
                            <div className="bg-white p-6 rounded-xl shadow-sm border flex items-center gap-4 hover:shadow-md transition-shadow">
                                <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                    <Trophy className="h-6 w-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Problems Solved</p>
                                    <h3 className="text-2xl font-bold">{analytics.problemsSolved}</h3>
                                </div>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-sm border flex items-center gap-4 hover:shadow-md transition-shadow">
                                <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                                    <CheckCircle2 className="h-6 w-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Success Rate</p>
                                    <h3 className="text-2xl font-bold">{analytics.successRate}%</h3>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Charts Section */}
                    <AnalyticsCharts analytics={analytics} />

                    {/* Payment Methods */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2">
                            <PaymentMethods methods={user.paymentMethods || []} />
                        </div>
                    </div>
                </div>
            </main>
            <Footer />

            {/* ── Edit Profile Modal ── */}
            {isEditing && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                        onClick={() => setIsEditing(false)}
                    />
                    {/* Modal card */}
                    <div className="relative bg-white rounded-2xl shadow-2xl border w-full max-w-md p-6 animate-scale-in">
                        {/* Header */}
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-foreground">Edit Profile</h2>
                            <button
                                onClick={() => setIsEditing(false)}
                                className="p-1.5 rounded-lg hover:bg-muted transition-colors"
                            >
                                <X className="h-5 w-5 text-muted-foreground" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            {/* Username */}
                            <div>
                                <label className="block text-sm font-medium text-foreground mb-1.5">
                                    Username / Display Name <span className="text-destructive">*</span>
                                </label>
                                <Input
                                    value={editName}
                                    onChange={e => setEditName(e.target.value)}
                                    placeholder="John Doe"
                                />
                            </div>

                            {/* Avatar */}
                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-foreground">
                                    Profile Picture
                                </label>
                                <div className="flex flex-col gap-2">
                                    <Input
                                        value={editAvatar}
                                        onChange={e => setEditAvatar(e.target.value)}
                                        placeholder="Image URL (e.g., https://example.com/avatar.png)"
                                    />
                                    <div className="flex items-center gap-4">
                                        <div className="flex-1 h-px bg-border"></div>
                                        <span className="text-xs text-muted-foreground uppercase">Or upload</span>
                                        <div className="flex-1 h-px bg-border"></div>
                                    </div>
                                    <Input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageUpload}
                                        className="cursor-pointer file:text-primary file:bg-primary/10 file:border-0 hover:file:bg-primary/20 file:px-4 file:py-1 file:rounded-md file:mr-4 file:text-xs file:font-semibold"
                                    />
                                </div>
                            </div>

                            {/* Bio */}
                            <div>
                                <label className="block text-sm font-medium text-foreground mb-1.5">
                                    Bio
                                </label>
                                <Input
                                    value={editBio}
                                    onChange={e => setEditBio(e.target.value)}
                                    placeholder="Full Stack Developer | React enthusiast"
                                />
                            </div>

                            {/* GitHub */}
                            <div>
                                <label className="block text-sm font-medium text-foreground mb-1.5 flex items-center gap-1.5">
                                    <Github className="h-4 w-4" /> GitHub Profile URL
                                </label>
                                <Input
                                    value={editGithub}
                                    onChange={e => setEditGithub(e.target.value)}
                                    placeholder="https://github.com/username"
                                />
                            </div>

                            {/* LinkedIn */}
                            <div>
                                <label className="block text-sm font-medium text-foreground mb-1.5 flex items-center gap-1.5">
                                    <Linkedin className="h-4 w-4" /> LinkedIn Profile URL
                                </label>
                                <Input
                                    value={editLinkedIn}
                                    onChange={e => setEditLinkedIn(e.target.value)}
                                    placeholder="https://linkedin.com/in/username"
                                />
                                <p className="text-xs text-muted-foreground mt-1">Optional — leave blank to hide</p>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-3 mt-6">
                            <Button variant="outline" className="flex-1" onClick={() => setIsEditing(false)}>
                                Cancel
                            </Button>
                            <Button className="flex-1" onClick={handleSave}>
                                Save Changes
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProfilePage;
