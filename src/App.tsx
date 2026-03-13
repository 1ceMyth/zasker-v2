/**
 * Main App Component
 * Sets up routing and global providers
 */

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";

// Page imports
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/auth/LoginPage";
import SignupPage from "./pages/auth/SignupPage";
import SolverDashboard from "./pages/solver/SolverDashboard";
import ProblemDetailPage from "./pages/solver/ProblemDetailPage";
import ProfilePage from "./pages/profile/ProfilePage";
import CompanyDashboard from "./pages/company/CompanyDashboard";
import PostProblemPage from "./pages/company/PostProblemPage";
import SolutionsReviewPage from "./pages/company/SolutionsReviewPage";
import NotFound from "./pages/NotFound";
import { AnimatedBackground } from "@/components/layout/AnimatedBackground";

// Create query client for data fetching
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AnimatedBackground />
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />

            {/* Solver routes */}
            <Route path="/solver/dashboard" element={<SolverDashboard />} />
            <Route path="/solver/problem/:id" element={<ProblemDetailPage />} />
            <Route path="/profile" element={<ProfilePage />} />

            {/* Company routes */}
            <Route path="/company/dashboard" element={<CompanyDashboard />} />
            <Route path="/company/solutions-review" element={<SolutionsReviewPage />} />
            <Route path="/company/post-problem" element={<PostProblemPage />} />
            <Route path="/company/problem/:id" element={<ProblemDetailPage />} />

            {/* 404 catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
