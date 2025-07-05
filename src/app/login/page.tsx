
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { LogIn } from 'lucide-react';
import Link from 'next/link';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Skeleton } from '@/components/ui/skeleton';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const [showConfigWarning, setShowConfigWarning] = useState(false);
  const { user, isLoadingAuth } = useAppContext();

  useEffect(() => {
    if (!isLoadingAuth && user) {
      router.push('/');
    }
  }, [user, isLoadingAuth, router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setShowConfigWarning(false);

    // Super Admin Check (for prototype purposes)
    if (email === 'admin@admin.com' && password === 'admin@admin.com') {
      toast({
        title: 'Admin Login Successful',
        description: 'Redirecting to Admin Panel...',
      });
      router.push('/admin/dashboard');
      // No need to set loading to false, we are navigating away
      return;
    }
    
    // Regular User/Supplier Login
    try {
      await signInWithEmailAndPassword(auth, email, password);
      // In a real app, you would fetch the user's role (Buyer/Supplier) here
      // and redirect accordingly. For this prototype, we'll assume they are a Buyer.
      toast({
        title: 'Login Successful',
        description: 'Welcome back!',
      });
      router.push('/');
    } catch (error: any) {
      let description = 'An error occurred. Please try again.';
      switch (error.code) {
        case 'auth/invalid-email':
          description = 'Please enter a valid email address.';
          break;
        case 'auth/user-not-found':
        case 'auth/wrong-password':
        case 'auth/invalid-credential':
          description = 'Incorrect email or password.';
          break;
        case 'auth/too-many-requests':
          description = 'Access to this account has been temporarily disabled due to many failed login attempts. You can try again later.';
          break;
        case 'auth/api-key-not-valid':
          setShowConfigWarning(true);
          description = 'The API key is invalid. Please check your Firebase configuration.';
          break;
        default:
          description = error.message || 'An unexpected error occurred. Please check your Firebase configuration and try again.';
          break;
      }
      if (!showConfigWarning) {
        toast({
          variant: 'destructive',
          title: 'Login Failed',
          description: description,
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoadingAuth || (!isLoadingAuth && user)) {
    return (
      <div className="flex items-center justify-center min-h-full bg-background py-12">
        <Card className="w-full max-w-md">
          <CardHeader>
            <Skeleton className="h-8 w-3/4 mx-auto" />
            <Skeleton className="h-4 w-1/2 mx-auto" />
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-10 w-full" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-10 w-full" />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-full bg-background py-12">
      <Card className="w-full max-w-md">
        <form onSubmit={handleLogin}>
          <CardHeader className="text-center">
            <CardTitle className="font-headline text-3xl">Marketplace Login</CardTitle>
            <CardDescription>Login as a Buyer, Supplier, or Admin</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             {showConfigWarning && (
              <Alert variant="destructive">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Configuration Error</AlertTitle>
                <AlertDescription>
                  Your Firebase API key is invalid. Please update the configuration in <strong>src/lib/firebase.ts</strong> with the correct values from your Firebase project settings.
                </AlertDescription>
              </Alert>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Logging in...' : (
                <>
                  <LogIn className="mr-2 h-4 w-4" />
                  Login
                </>
              )}
            </Button>
            <p className="text-sm text-center text-muted-foreground">
              Don't have an account?{' '}
              <Link href="/register" className="font-semibold text-primary hover:underline">
                Register here
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
