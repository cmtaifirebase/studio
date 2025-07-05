
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, type User } from 'firebase/auth';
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
import { mockUsers } from '@/lib/adminData';

// This type should match the structure of a full registration request
type ApprovedUser = {
  id: string;
  companyName: string;
  companyAddress: string;
  registrationNumber: string;
  contactName: string;
  email: string;
  password?: string;
  role: string;
  date: string;
  references: string;
};


export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const [showConfigWarning, setShowConfigWarning] = useState(false);
  const { user, isLoadingAuth, setRole, role } = useAppContext();

  useEffect(() => {
    // This is the most reliable way to check for config issues.
    // If the auth object from firebase.ts is null, initialization failed.
    if (!auth) {
      setShowConfigWarning(true);
    }
  }, []);

  useEffect(() => {
    if (!isLoadingAuth && user) {
       // A user is already logged in, redirect them based on their role.
      if (role === 'Admin' || user.email === 'admin@admin.com') {
        router.push('/admin');
      } else if (role === 'Supplier') {
        router.push('/supplier');
      } else { // Defaults to Buyer or if role is not set yet
        router.push('/');
      }
    }
  }, [user, role, isLoadingAuth, router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // This single check is now the source of truth for Firebase configuration.
    if (!auth) {
      setShowConfigWarning(true);
      setIsLoading(false);
      return;
    }

    // Super Admin Check
    if (email === 'admin@admin.com' && password === 'admin@admin.com') {
      setRole('Admin');
      toast({ title: 'Admin Login Successful', description: 'Redirecting to Admin Panel...' });
      router.push('/admin/dashboard');
      return;
    }
    
    // Regular User/Supplier Login Flow
    try {
      const approvedUsersFromStorage: ApprovedUser[] = JSON.parse(localStorage.getItem('approvedUsers') || '[]');
      const allApprovedUsers: ApprovedUser[] = [
          ...mockUsers.map(u => ({
              id: u.id, companyName: u.company, contactName: u.name, email: u.email,
              password: u.password, role: u.role, date: u.dateJoined, companyAddress: '',
              registrationNumber: '', references: ''
          })),
          ...approvedUsersFromStorage
      ];

      const approvedUser = allApprovedUsers.find(u => u.email === email);

      if (!approvedUser) {
          toast({ variant: 'destructive', title: 'Login Failed', description: 'Your account is not approved or does not exist.' });
          setIsLoading(false);
          return;
      }
      
      const passwordForCreation = approvedUser.password || password;

      try {
        await signInWithEmailAndPassword(auth, email, password);
        toast({ title: 'Login Successful', description: 'Welcome back!' });
      } catch (signInError: any) {
        if (signInError.code === 'auth/user-not-found' || signInError.code === 'auth/invalid-credential') {
          // If user is not found, try creating them if they are approved.
          try {
            await createUserWithEmailAndPassword(auth, email, passwordForCreation);
            toast({ title: 'Account Created & Logged In', description: 'Welcome to the marketplace!' });
          } catch (createError: any) {
             if (createError.code === 'auth/email-already-in-use') {
                // This means user exists, so the initial signIn failed due to a wrong password.
                toast({ variant: 'destructive', title: 'Login Failed', description: 'Incorrect password. Please try again.' });
             } else {
                toast({ variant: 'destructive', title: 'Registration Failed', description: createError.message });
             }
             setIsLoading(false);
             return;
          }
        } else {
            // Handle other sign-in errors like network issues, etc.
            toast({ variant: 'destructive', title: 'Login Failed', description: signInError.message });
            setIsLoading(false);
            return;
        }
      }

      // On successful login or creation, set role and redirect
      setRole(approvedUser.role);
      const redirectPath = approvedUser.role === 'Supplier' ? '/supplier' : '/';
      router.push(redirectPath);

    } catch (error: any) {
      toast({ variant: 'destructive', title: 'Login Failed', description: 'An unexpected error occurred. Please try again.' });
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
                  Firebase is not configured. To fix this, open the <strong>src/lib/firebase.ts</strong> file and replace the placeholder values with your actual Firebase project configuration. You can find these credentials in your Firebase Console under Project Settings.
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
