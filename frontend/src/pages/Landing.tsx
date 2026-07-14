import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Rocket, Target, Zap, BarChart, ShieldCheck, Mail, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const Landing = () => {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground overflow-hidden font-sans selection:bg-indigo-500/30">
      
      {/* Navbar */}
      <header className="px-8 py-5 flex items-center justify-between border-b border-border/40 backdrop-blur-md sticky top-0 z-50 bg-background/80">
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-lg shadow-lg shadow-indigo-500/20">
            <Rocket className="h-6 w-6 text-white" />
          </div>
          <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-500">
            LeadPilot AI
          </span>
        </div>
        <nav className="flex gap-4 items-center">
          <Link to="/pricing" className="text-sm font-semibold hover:text-indigo-500 transition-colors">Pricing</Link>
          <Link to="/login" className="text-sm font-semibold hover:text-indigo-500 transition-colors">Sign In</Link>
          <Link to="/register">
            <Button className="bg-foreground text-background hover:bg-foreground/90 font-bold px-6 shadow-md rounded-full">
              Get Started
            </Button>
          </Link>
        </nav>
      </header>
      
      <main className="flex-1">
        
        {/* Hero Section */}
        <section className="relative px-4 pt-32 pb-40 flex flex-col items-center justify-center text-center">
          <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-[100px] animate-blob"></div>
          <div className="absolute top-[30%] right-[10%] w-96 h-96 bg-indigo-500/20 rounded-full mix-blend-multiply filter blur-[120px] animate-blob animation-delay-2000"></div>

          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={staggerContainer}
            className="relative z-10 max-w-5xl mx-auto"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-sm font-bold mb-6 border border-indigo-200">
              <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-pulse"></span>
              LeadPilot AI 2.0 is now live
            </motion.div>
            
            <motion.variants variants={fadeIn}>
              <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-8 leading-tight">
                Close More Deals with <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500">
                  AI Sales Intelligence
                </span>
              </h1>
            </motion.variants>

            <motion.p variants={fadeIn} className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 font-medium">
              Don't just find leads. Understand them. Let our AI analyze your prospects, predict objections, and write hyper-personalized cold emails that convert.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/register">
                <Button size="lg" className="text-lg px-8 py-6 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-xl shadow-indigo-500/30 font-bold group">
                  Start For Free
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 rounded-full font-bold border-2 hover:bg-secondary">
                  View Live Demo
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-slate-50 border-y border-border/50 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-black mb-4">Everything you need to dominate outreach</h2>
              <p className="text-xl text-muted-foreground">A complete sales engine powered by cutting-edge artificial intelligence.</p>
            </div>

            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {[
                { icon: Target, color: "text-blue-500", bg: "bg-blue-100", title: "Laser Targeted Prospecting", desc: "Find businesses exactly matching your ideal customer profile using our advanced SERP API search integration." },
                { icon: Zap, color: "text-purple-500", bg: "bg-purple-100", title: "Deep AI Analysis", desc: "Instantly scrape and analyze a company's website to uncover pain points before you ever reach out." },
                { icon: BarChart, color: "text-orange-500", bg: "bg-orange-100", title: "Prospect Scoring", desc: "Stop wasting time. Our AI scores prospects from 0-100 based on their digital maturity and likelihood to buy." },
                { icon: ShieldCheck, color: "text-emerald-500", bg: "bg-emerald-100", title: "Objection Handling", desc: "Predict what the client will say no to, and get perfectly crafted conversational responses to overcome them." },
                { icon: Mail, color: "text-indigo-500", bg: "bg-indigo-100", title: "1-Click Pitch Generation", desc: "Generate highly personalized cold emails and sales pitches tailored exactly to the prospect's weaknesses." },
                { icon: Rocket, color: "text-pink-500", bg: "bg-pink-100", title: "Outreach Strategy", desc: "Get actionable advice on the best platform, timing, and first message strategy to hook the decision maker." }
              ].map((feature, idx) => (
                <motion.div key={idx} variants={fadeIn} className="p-8 rounded-3xl bg-white border border-border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className={`h-14 w-14 rounded-2xl ${feature.bg} flex items-center justify-center mb-6`}>
                    <feature.icon className={`h-7 w-7 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground font-medium leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 relative text-center px-4">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-slate-900 to-indigo-950 rounded-[3rem] p-12 md:p-20 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/30 rounded-full blur-[80px]"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/30 rounded-full blur-[80px]"></div>
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-black mb-6">Ready to scale your agency?</h2>
              <p className="text-xl text-indigo-200 mb-10 max-w-2xl mx-auto font-medium">Join top-performing freelancers and agencies who are closing more deals in less time.</p>
              <Link to="/register">
                <Button size="lg" className="text-lg px-10 py-7 rounded-full bg-white text-indigo-950 hover:bg-indigo-50 font-black shadow-xl">
                  Create Your Free Account
                </Button>
              </Link>
            </div>
          </div>
        </section>

      </main>
      
      <footer className="py-8 text-center border-t text-muted-foreground bg-slate-50 font-medium">
        <p>&copy; {new Date().getFullYear()} LeadPilot AI. Built for the future of sales.</p>
      </footer>
    </div>
  );
};

export default Landing;
