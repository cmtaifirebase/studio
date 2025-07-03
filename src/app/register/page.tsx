
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { UserPlus } from 'lucide-react';
import Link from 'next/link';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { Skeleton } from '@/components/ui/skeleton';

export default function RegisterPage() {
  const [name, setName] = useState('');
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

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setShowConfigWarning(false);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      toast({
        title: 'Account Created!',
        description: 'You have been successfully registered.',
      });
      router.push('/');
    } catch (error: any) {
      let description = 'An error occurred. Please try again.';
      switch (error.code) {
        case 'auth/email-already-in-use':
          description = 'This email is already registered.';
          break;
        case 'auth/invalid-email':
          description = 'Please enter a valid email address.';
          break;
        case 'auth/weak-password':
          description = 'Password is too weak. Please use at least 6 characters.';
          break;
        case 'auth/api-key-not-valid':
          setShowConfigWarning(true);
          description = 'The API key is invalid. Please check your Firebase configuration.';
          break;
        default:
          description = error.message || 'An unexpected error occurred during registration. Please check your Firebase configuration and try again.';
          break;
      }
      if (!showConfigWarning) {
        toast({
          variant: 'destructive',
          title: 'Registration Failed',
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
        <form onSubmit={handleRegister}>
          <CardHeader className="text-center">
            <CardTitle className="font-headline text-3xl">Create a Buyer Account</CardTitle>
            <CardDescription>Join our exclusive network of diamond buyers</CardDescription>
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
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={isLoading}
              />
            </div>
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
               {isLoading ? 'Registering...' : (
                <>
                  <UserPlus className="mr-2 h-4 w-4" />
                  Register
                </>
              )}
            </Button>
            <p className="text-sm text-center text-muted-foreground">
              Already have an account?{' '}
              <Link href="/login" className="font-semibold text-primary hover:underline">
                Login here
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
