import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Fingerprint, Shield, Zap, Lock } from "lucide-react";
import { motion } from "framer-motion";

export default function Landing() {
  return (
    <div className="min-h-[100dvh] flex flex-col relative overflow-hidden">
      {/* Background gradients */}
      <div className="fixed inset-0 pointer-events-none z-[-1]">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-secondary/20 blur-[120px] rounded-full" />
      </div>

      <header className="container mx-auto px-6 py-6 flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <Fingerprint className="w-8 h-8 text-primary" />
          <span className="text-xl font-bold tracking-tight">VaultPass</span>
        </div>
        <nav className="flex items-center gap-4">
          <Link href="/auth" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-login">
            Log In
          </Link>
          <Link href="/auth">
            <Button variant="default" size="sm" data-testid="btn-nav-signup" className="shadow-[0_0_20px_rgba(0,255,255,0.3)] hover:shadow-[0_0_30px_rgba(0,255,255,0.5)] transition-all">
              Sign Up
            </Button>
          </Link>
        </nav>
      </header>

      <main className="flex-1 flex flex-col z-10">
        {/* Hero Section */}
        <section className="container mx-auto px-6 py-24 md:py-32 flex flex-col lg:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
              <Zap className="w-4 h-4" />
              <span>Next Generation Identity</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[1.1]">
              Your device is<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                your password.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
              Frictionless, secure, and entirely local. Experience authentication that feels like magic with zero servers and zero passwords.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/auth">
                <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8 shadow-[0_0_30px_rgba(0,255,255,0.4)] hover:shadow-[0_0_50px_rgba(0,255,255,0.6)] transition-all" data-testid="btn-hero-signup">
                  Get Started Now
                </Button>
              </Link>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="flex-1 w-full max-w-lg relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-border shadow-2xl relative">
              <img src="/hero.png" alt="Abstract biometric scanner glowing" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-tr from-background/80 via-transparent to-transparent" />
            </div>
          </motion.div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-6 py-24 bg-card/50 border-y border-border backdrop-blur-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                <Fingerprint className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Biometric Precision</h3>
              <p className="text-muted-foreground">Using advanced hardware fingerprinting to uniquely identify your machine without invasive tracking.</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-4"
            >
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center border border-secondary/20">
                <Lock className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-bold">Zero Knowledge</h3>
              <p className="text-muted-foreground">Everything stays in your browser. We don't have servers. We don't have a database. You own your identity.</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="space-y-4"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Absolute Security</h3>
              <p className="text-muted-foreground">By completely removing the password, we remove the ability for it to be stolen, guessed, or leaked.</p>
            </motion.div>
          </div>
        </section>

        {/* Detail Section */}
        <section className="container mx-auto px-6 py-24 md:py-32 flex flex-col md:flex-row-reverse items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 space-y-6"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Your Personal Vault</h2>
            <p className="text-lg text-muted-foreground">
              Step into the future of access control. VaultPass turns your specific combination of hardware, OS, and browser into an unforgeable key. No one else has your exact signature.
            </p>
          </motion.div>
          <motion.div 
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
            className="flex-1 w-full max-w-lg"
          >
             <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-border shadow-2xl relative">
              <img src="/vault.png" alt="Modern luxury personal vault" className="w-full h-full object-cover" />
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-border py-8 text-center text-muted-foreground text-sm">
        <p>© {new Date().getFullYear()} VaultPass. Secure by design.</p>
      </footer>
    </div>
  );
}
