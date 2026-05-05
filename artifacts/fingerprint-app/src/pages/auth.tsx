import { useState, useEffect, useRef } from "react";
import { Link as WouterLink, useLocation } from "wouter";
import { useAuth } from "@/contexts/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Fingerprint, Upload, Download, Loader2, FileKey } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

export default function Auth() {
  const [, setLocation] = useLocation();
  const { isAuthenticated, isLoading: authLoading, signup, loginWithKeypair } = useAuth();
  const { toast } = useToast();

  const [username, setUsername] = useState("");
  const [isBusy, setIsBusy] = useState(false);
  const [activeTab, setActiveTab] = useState("login");
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isAuthenticated) {
      setLocation("/home");
    }
  }, [isAuthenticated, setLocation]);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;
    setIsBusy(true);
    try {
      await signup(username.trim());
      toast({
        title: "Vault Created",
        description: "Your key file has been downloaded. Keep it safe — it's your only way in.",
      });
    } catch {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate your keypair. Please try again.",
      });
    }
    setIsBusy(false);
  };

  const handleFile = async (file: File) => {
    if (!file.name.endsWith(".json")) {
      toast({ variant: "destructive", title: "Wrong file", description: "Please upload your vaultpass .json key file." });
      return;
    }
    setIsBusy(true);
    const success = await loginWithKeypair(file);
    setIsBusy(false);
    if (success) {
      toast({ title: "Access Granted", description: "Key verified. Welcome back." });
    } else {
      toast({
        variant: "destructive",
        title: "Invalid Key File",
        description: "This file isn't a valid VaultPass key, or it may be corrupted.",
      });
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  if (authLoading || isAuthenticated) return null;

  return (
    <div className="min-h-[100dvh] flex items-center justify-center p-4 relative overflow-hidden bg-background">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary))_0%,transparent_70%)] opacity-10 blur-3xl" />
      </div>

      <div className="w-full max-w-md z-10 relative">
        <WouterLink href="/" className="absolute -top-12 left-0 flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
          <Fingerprint className="w-5 h-5 text-primary" />
          <span className="font-bold">VaultPass</span>
        </WouterLink>

        <Card className="border-border/50 bg-card/60 backdrop-blur-xl shadow-2xl shadow-primary/10 overflow-hidden relative">
          <AnimatePresence>
            {isBusy && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-background/95 backdrop-blur-md"
              >
                <motion.div
                  animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative"
                >
                  <FileKey className="w-20 h-20 text-primary" />
                  <motion.div
                    className="absolute inset-0 bg-primary/20 rounded-full blur-xl"
                    animate={{ scale: [1, 1.6, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                </motion.div>
                <p className="mt-8 text-primary font-mono text-sm uppercase tracking-widest animate-pulse">
                  Generating Cryptographic Keys...
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <CardHeader>
            <CardTitle className="text-2xl font-bold tracking-tight">Access Terminal</CardTitle>
            <CardDescription>Your key file is your identity — no passwords, no accounts</CardDescription>
          </CardHeader>

          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6 bg-background/50 border border-border/50">
                <TabsTrigger value="login" data-testid="tab-login">Log In</TabsTrigger>
                <TabsTrigger value="signup" data-testid="tab-signup">Sign Up</TabsTrigger>
              </TabsList>

              {/* ── LOGIN ── */}
              <TabsContent value="login" className="space-y-4">
                <p className="text-sm text-muted-foreground text-center">
                  Upload the <code className="text-primary text-xs bg-primary/10 px-1 py-0.5 rounded">vaultpass-*.json</code> file you downloaded when you signed up.
                </p>

                <div
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  data-testid="drop-zone"
                  className={`
                    relative flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed
                    cursor-pointer p-10 transition-all duration-200
                    ${dragOver
                      ? "border-primary bg-primary/10 scale-[1.02]"
                      : "border-border/50 hover:border-primary/50 hover:bg-primary/5"
                    }
                  `}
                >
                  <Upload className={`w-10 h-10 transition-colors ${dragOver ? "text-primary" : "text-muted-foreground"}`} />
                  <div className="text-center">
                    <p className="font-medium text-sm">Drop your key file here</p>
                    <p className="text-xs text-muted-foreground mt-1">or click to browse</p>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".json"
                    className="hidden"
                    onChange={handleFileInput}
                    data-testid="input-keypair-file"
                  />
                </div>

                <p className="text-xs text-center text-muted-foreground">
                  New here?{" "}
                  <button
                    onClick={() => setActiveTab("signup")}
                    className="text-primary underline underline-offset-2"
                    data-testid="link-go-signup"
                  >
                    Create a vault
                  </button>
                </p>
              </TabsContent>

              {/* ── SIGN UP ── */}
              <TabsContent value="signup">
                <form onSubmit={handleSignup} className="space-y-5">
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

                  <div className="rounded-lg bg-primary/5 border border-primary/20 p-4 text-sm text-muted-foreground space-y-1">
                    <p className="flex items-center gap-2 font-medium text-foreground">
                      <Download className="w-4 h-4 text-primary shrink-0" />
                      A key file will be downloaded
                    </p>
                    <p className="text-xs pl-6">
                      This <code className="text-primary">vaultpass-{username || "you"}.json</code> file is your only credential.
                      We store nothing. Keep it somewhere safe.
                    </p>
                  </div>

                  <Button
                    type="submit"
                    className="w-full h-12 text-lg"
                    disabled={!username.trim() || isBusy}
                    data-testid="btn-create-account"
                  >
                    {isBusy ? (
                      <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Generating Keys…</>
                    ) : (
                      <><FileKey className="w-4 h-4 mr-2" /> Create Vault & Download Key</>
                    )}
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    Already have a key file?{" "}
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
