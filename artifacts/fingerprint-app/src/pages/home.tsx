import { useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/contexts/auth-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Fingerprint, LogOut, Clock, Calendar, ShieldCheck, User, KeyRound } from "lucide-react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { getKeyFingerprint } from "@/lib/crypto";

export default function Home() {
  const [, setLocation] = useLocation();
  const { user, isAuthenticated, logout, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      setLocation("/auth");
    }
  }, [isAuthenticated, isLoading, setLocation]);

  if (isLoading || !user) return null;

  const handleSignOut = () => {
    logout();
    setLocation("/");
  };

  const keyFingerprint = getKeyFingerprint(user.publicKey);

  return (
    <div className="min-h-[100dvh] bg-background">
      <header className="border-b border-border/50 bg-card/30 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Fingerprint className="w-6 h-6 text-primary" />
            <span className="font-bold tracking-tight">VaultPass</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleSignOut}
            data-testid="btn-signout"
            className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12 md:py-20 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">
            Hi,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              {user.username}
            </span>
          </h1>
          <p className="text-muted-foreground text-lg">
            You're in. Your cryptographic key was verified.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="bg-card/50 border-border/50 backdrop-blur-sm h-full hover:border-primary/30 transition-colors">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Username
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold" data-testid="text-username">
                  {user.username}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="bg-card/50 border-border/50 backdrop-blur-sm h-full hover:border-primary/30 transition-colors">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Vault Created
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {format(new Date(user.createdAt), "MMM d, yyyy")}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="bg-card/50 border-border/50 backdrop-blur-sm h-full hover:border-primary/30 transition-colors">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Last Login
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-lg font-bold">
                  {format(new Date(user.lastLogin), "h:mm a")}
                </div>
                <div className="text-sm text-muted-foreground">
                  {format(new Date(user.lastLogin), "MMM d, yyyy")}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="md:col-span-2 lg:col-span-3"
          >
            <Card className="bg-card/50 border-border/50 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute left-0 bottom-0 w-48 h-48 bg-primary/5 blur-3xl rounded-full pointer-events-none" />
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <KeyRound className="w-5 h-5 text-primary" />
                  Public Key Fingerprint
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  className="font-mono text-primary tracking-widest text-lg bg-background/50 border border-border/50 rounded-lg px-5 py-4 break-all"
                  data-testid="text-key-fingerprint"
                >
                  {keyFingerprint}
                </div>
                <p className="text-xs text-muted-foreground mt-3 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-primary shrink-0" />
                  Derived from your ECDSA P-256 public key. Your private key never leaves your device.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
