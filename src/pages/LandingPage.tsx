/**
 * Landing Page
 * Public page explaining the platform with signup CTAs
 */

import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import {
  Zap,
  Users,
  Building2,
  Target,
  DollarSign,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Trophy,
  Lightbulb
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-hero text-white py-20 lg:py-28 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8 max-w-7xl mx-auto">
              <div className="flex-1 text-center lg:text-left">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6 animate-fade-up">
                  <Sparkles className="w-4 h-4 text-accent" />
                  <span className="text-sm font-medium">Reward-Based Problem Solving</span>
                </div>

                {/* Headline */}
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-up stagger-1">
                  Solve Problems.
                  <span className="block text-primary mt-2">Earn Rewards.</span>
                </h1>

                {/* Subheadline */}
                <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto lg:mx-0 animate-fade-up stagger-2">
                  Zasker connects talented problem-solvers with companies looking for innovative solutions.
                  Choose challenges that match your skills and earn rewards.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-up stagger-3">
                  <Button variant="hero" size="xl" asChild>
                    <Link to="/signup?role=solver">
                      <Users className="w-5 h-5 mr-2" />
                      Join as Solver
                    </Link>
                  </Button>
                  <Button variant="heroOutline" size="xl" asChild>
                    <Link to="/signup?role=company">
                      <Building2 className="w-5 h-5 mr-2" />
                      Post Problems
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Hero Image */}
              <div className="flex-1 w-full max-w-lg lg:max-w-none animate-fade-up stagger-2">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-2xl blur-2xl transform scale-105"></div>
                  <img
                    src="/hero_real.png"
                    alt="Zasker Platform Collaboration"
                    className="relative w-full h-auto object-cover rounded-2xl border border-white/10 shadow-2xl z-10"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                How Zasker Works
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Simple steps to start solving problems or find solutions for your company
              </p>
            </div>

            {/* Steps grid */}
            <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
              {/* For Solvers */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">For Solvers</h3>
                </div>

                {/* Step items */}
                {[
                  { icon: Target, title: 'Browse Problems', desc: 'Explore challenges by category, difficulty, and reward' },
                  { icon: Lightbulb, title: 'Submit Solutions', desc: 'Craft your solution and submit for review' },
                  { icon: DollarSign, title: 'Earn Rewards', desc: 'Get paid when your solution is accepted' },
                ].map((step, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-xl bg-card shadow-card border border-border/50 hover-lift">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <step.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{step.title}</h4>
                      <p className="text-sm text-muted-foreground">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* For Companies */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">For Companies</h3>
                </div>

                {/* Step items */}
                {[
                  { icon: Zap, title: 'Post Problems', desc: 'Describe your challenge and set a reward' },
                  { icon: Users, title: 'Receive Solutions', desc: 'Review submissions from talented solvers' },
                  { icon: Trophy, title: 'Choose the Best', desc: 'Accept the solution that fits your needs' },
                ].map((step, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-xl bg-card shadow-card border border-border/50 hover-lift">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                      <step.icon className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{step.title}</h4>
                      <p className="text-sm text-muted-foreground">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Why Choose Zasker?
              </h2>
            </div>

            <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto">
              <div className="flex-1">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-bl from-primary/20 to-accent/20 rounded-2xl blur-2xl transform scale-105"></div>
                  <img
                    src="/features_real.png"
                    alt="Platform Earning Potential"
                    className="relative w-full h-auto object-cover rounded-2xl border border-border/50 shadow-2xl z-10"
                  />
                </div>
              </div>
              <div className="flex-1 grid sm:grid-cols-2 gap-6 w-full">
                {[
                  { icon: Target, title: 'Diverse Challenges', desc: 'From web dev to ML, find problems in your domain' },
                  { icon: DollarSign, title: 'Fair Rewards', desc: 'Earn $10-$100 per solution based on difficulty' },
                  { icon: CheckCircle2, title: 'Quality Focus', desc: 'Solutions are reviewed before acceptance' },
                  { icon: Sparkles, title: 'Skill Growth', desc: 'Build your portfolio with real-world projects' },
                ].map((feature, i) => (
                  <div key={i} className="p-6 rounded-xl bg-card shadow-card border border-border/50 text-center hover-lift">
                    <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mx-auto mb-4 shadow-glow">
                      <feature.icon className="w-7 h-7 text-white" />
                    </div>
                    <h4 className="font-semibold text-foreground mb-2">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-hero text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
              Join Zasker today and start solving problems or finding solutions.
            </p>
            <Button variant="hero" size="xl" asChild>
              <Link to="/signup">
                Create Your Account
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
