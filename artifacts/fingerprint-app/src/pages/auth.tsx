import { useState, useEffect } from "react";
import { Link as WouterLink } from "wouter";
import { useLocation } from "wouter";
import { useAuth } from "@/contexts/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Fingerprint } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

const STORAGE_KEY = "vaultpass_user";

export default function Auth() {
  const [, setLocation] = useLocation();
  const { isAuthenticated, login, isLoading: authLoading } = useAuth();
  const { toast } = useToast();

  const [username, setUsername] = useState("");
  const [isScanning, setIsScanning] = useState(false);

  // Default to Sign Up if no account exists on this device
  const hasAccount = !!localStorage.getItem(STORAGE_KEY);
  const [activeTab, setActiveTab] = useState(hasAccount ? "login" : "signup");

  useEffect(() => {
    if (isAuthenticated) {
      setLocation("/home");
    }
  }, [isAuthenticated, setLocation]);

  const handleLogin = async () => {
    setIsScanning(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const success = await login();
    setIsScanning(false);

    if (success) {
      toast({
        title: "Access Granted",
        description: "Device recognized successfully.",
      });
    } else {
      // No account found — guide them to sign up
      setActiveTab("signup");
      toast({
        variant: "destructive",
        title: "No account found",
        description: "This device has no vault yet. Create one below.",
      });
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;

    setIsScanning(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const success = await login(username);
    setIsScanning(false);

    if (success) {
      toast({
        title: "Vault Created",
        description: "Your device is now your key.",
      });
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Something went wrong. Please try again.",
      });
    }
  };

  if (authLoading || isAuthenticated) return null;

  return (
    <div className="min-h-[100dvh] flex items-center justify-center p-4 relative overflow-hidden bg-background">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary))_0%,transparent_100%)] opacity-20 blur-3xl scale-150 animate-pulse" />
      </div>

      <div className="w-full max-w-md z-10 relative">
        <WouterLink href="/" className="absolute -top-12 left-0 flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
          <Fingerprint className="w-5 h-5 text-primary" />
          <span className="font-bold">VaultPass</span>
        </WouterLink>

        <Card className="border-border/50 bg-card/60 backdrop-blur-xl shadow-2xl shadow-primary/10 overflow-hidden relative">
          <AnimatePresence>
            {isScanning && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-background/95 backdrop-blur-md"
              >
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative"
                >
                  <Fingerprint className="w-24 h-24 text-primary" />
                  <motion.div
                    className="absolute inset-0 bg-primary/20 rounded-full blur-xl"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                  <motion.div
                    className="absolute left-0 right-0 h-0.5 bg-primary shadow-[0_0_10px_rgba(0,255,255,0.8)]"
                    animate={{ top: ["0%", "100%", "0%"] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  />
                </motion.div>
                <p className="mt-8 text-primary font-mono text-sm uppercase tracking-widest animate-pulse">
                  Analyzing Hardware Signature...
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <CardHeader>
            <CardTitle className="text-2xl font-bold tracking-tight">Access Terminal</CardTitle>
            <CardDescription>Authenticate using your device fingerprint</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6 bg-background/50 border border-border/50">
                <TabsTrigger value="login" data-testid="tab-login">Log In</TabsTrigger>
                <TabsTrigger value="signup" data-testid="tab-signup">Sign Up</TabsTrigger>
              </TabsList>

              <TabsContent value="login" className="space-y-4">
                <div className="flex flex-col items-center justify-center py-6 space-y-6">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                    <Fingerprint className="w-8 h-8 text-primary" />
                  </div>
                  <p className="text-center text-sm text-muted-foreground max-w-xs">
                    Already have a vault on this device? Click below to gain access.
                  </p>
                  <Button
                    className="w-full h-12 text-lg shadow-[0_0_20px_rgba(0,255,255,0.2)] hover:shadow-[0_0_30px_rgba(0,255,255,0.4)]"
                    onClick={handleLogin}
                    data-testid="btn-recognize-me"
                  >
                    Recognize Me
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    New here?{" "}
                    <button
                      onClick={() => setActiveTab("signup")}
                      className="text-primary underline underline-offset-2"
                      data-testid="link-go-signup"
                    >
                      Create a vault
                    </button>
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="signup">
                <form onSubmit={handleSignup} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="username">Choose a username</Label>
                    <Input
                      id="username"
                      placeholder="Enter a name"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="h-12 bg-background/50 border-border/50 focus-visible:ring-primary/50"
                      data-testid="input-username"
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full h-12 text-lg shadow-[0_0_20px_rgba(0,255,255,0.2)] hover:shadow-[0_0_30px_rgba(0,255,255,0.4)]"
                    disabled={!username.trim()}
                    data-testid="btn-create-account"
                  >
                    Create Vault
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    Already have a vault?{" "}
                    <button
                      type="button"
                      onClick={() => setActiveTab("login")}
                      className="text-primary underline underline-offset-2"
                      data-testid="link-go-login"
                    >
                      Log in
                    </button>
                  </p>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
