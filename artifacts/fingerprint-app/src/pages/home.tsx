import { useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/contexts/auth-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Fingerprint, LogOut, Clock, Calendar, ShieldCheck, User } from "lucide-react";
import { motion } from "framer-motion";
import { format } from "date-fns";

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

  const truncatedFingerprint = user.fingerprintId.substring(0, 8) + "..." + user.fingerprintId.substring(user.fingerprintId.length - 4);

  return (
    <div className="min-h-[100dvh] bg-background">
      <header className="border-b border-border/50 bg-card/30 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Fingerprint className="w-6 h-6 text-primary" />
            <span className="font-bold tracking-tight">VaultPass</span>
          </div>
          <Button variant="ghost" size="sm" onClick={handleSignOut} data-testid="btn-signout" className="text-muted-foreground hover:text-destructive hover:bg-destructive/10">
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
            Hi, <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">{user.username}</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Welcome back to your secure vault.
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
                  Identity Moniker
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold" data-testid="text-username">{user.username}</div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="bg-card/50 border-border/50 backdrop-blur-sm h-full hover:border-primary/30 transition-colors relative overflow-hidden">
              <div className="absolute right-0 top-0 w-24 h-24 bg-primary/5 blur-2xl rounded-full" />
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" />
                  Device Signature
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-mono tracking-wider text-primary" data-testid="text-fingerprint">
                  {truncatedFingerprint}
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
            transition={{ duration: 0.5, delay: 0.4 }}
            className="md:col-span-2 lg:col-span-3"
          >
            <Card className="bg-card/50 border-border/50 backdrop-blur-sm relative overflow-hidden">
               <div className="absolute left-0 bottom-0 w-48 h-48 bg-secondary/5 blur-3xl rounded-full pointer-events-none" />
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-secondary" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-4 rounded-lg bg-background/50 border border-border/50">
                  <div>
                    <p className="font-medium">Successful Login</p>
                    <p className="text-sm text-muted-foreground">Authorized via hardware fingerprint</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{format(new Date(user.lastLogin), "h:mm a")}</p>
                    <p className="text-sm text-muted-foreground">{format(new Date(user.lastLogin), "MMM d, yyyy")}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
