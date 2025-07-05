
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { UserPlus } from 'lucide-react';
import Link from 'next/link';
import { useAppContext } from '@/context/AppContext';
import { Skeleton } from '@/components/ui/skeleton';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';

type RegistrationRequest = {
  id: string;
  companyName: string;
  companyAddress: string;
  registrationNumber: string;
  contactName: string;
  email: string;
  role: string;
  date: string;
  references: string;
};

export default function RegisterPage() {
  const [role, setRole] = useState('buyer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [companyAddress, setCompanyAddress] = useState('');
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [references, setReferences] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const { user, isLoadingAuth } = useAppContext();

  useEffect(() => {
    if (!isLoadingAuth && user) {
      router.push('/');
    }
  }, [user, isLoadingAuth, router]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate sending the request to the admin panel via localStorage
    try {
      const existingRequests: RegistrationRequest[] = JSON.parse(localStorage.getItem('pendingRegistrations') || '[]');
      const newRequest: RegistrationRequest = {
        id: `REG-${Date.now().toString().slice(-4)}`, // Simple unique ID
        companyName,
        companyAddress,
        registrationNumber,
        contactName: name,
        email,
        role: role === 'supplier' ? 'Supplier' : 'Buyer',
        date: new Date().toISOString().split('T')[0], // Format: YYYY-MM-DD
        references,
      };

      const updatedRequests = [...existingRequests, newRequest];
      localStorage.setItem('pendingRegistrations', JSON.stringify(updatedRequests));

      toast({
        title: 'Request Sent!',
        description: 'Your registration request has been sent to the admin for approval.',
      });
      router.push('/login');

    } catch (error) {
      console.error("Failed to save registration request:", error);
      toast({
        variant: 'destructive',
        title: 'Submission Failed',
        description: 'There was an error submitting your request. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoadingAuth || (!isLoadingAuth && user)) {
    return (
      <div className="flex items-center justify-center min-h-full bg-background py-12">
        <Card className="w-full max-w-lg">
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
    <div className="flex items-center justify-center min-h-full bg-background py-12 px-4">
      <Card className="w-full max-w-lg">
        <form onSubmit={handleRegister}>
          <CardHeader className="text-center">
            <CardTitle className="font-headline text-3xl">Create a Marketplace Account</CardTitle>
            <CardDescription>Join our exclusive network of diamond buyers and suppliers. All applications are subject to admin approval.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>I want to register as a:</Label>
              <RadioGroup defaultValue="buyer" onValueChange={setRole} className="flex gap-4 pt-2">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="buyer" id="buyer" />
                  <Label htmlFor="buyer">Buyer</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="supplier" id="supplier" />
                  <Label htmlFor="supplier">Supplier</Label>
                </div>
              </RadioGroup>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" type="text" placeholder="John Doe" required value={name} onChange={(e) => setName(e.target.value)} disabled={isLoading} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="your@email.com" required value={email} onChange={(e) => setEmail(e.target.value)} disabled={isLoading} />
                </div>
            </div>
             <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" placeholder="••••••••" required value={password} onChange={(e) => setPassword(e.target.value)} disabled={isLoading} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="companyName">Company Name</Label>
              <Input id="companyName" type="text" placeholder="ABC Gems Inc." required value={companyName} onChange={(e) => setCompanyName(e.target.value)} disabled={isLoading} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="companyAddress">Full Company Address</Label>
              <Input id="companyAddress" type="text" placeholder="123 Gemstone Lane, Jewel City, 12345" required value={companyAddress} onChange={(e) => setCompanyAddress(e.target.value)} disabled={isLoading} />
            </div>
            <div className="space-y-2">
                <Label htmlFor="registrationNumber">Business Registration Number (e.g., GSTIN, EIN)</Label>
                <Input id="registrationNumber" type="text" placeholder="UINXXXXXX" required value={registrationNumber} onChange={(e) => setRegistrationNumber(e.target.value)} disabled={isLoading} />
            </div>
            <div className="space-y-2">
                <Label htmlFor="references">Business References</Label>
                <Textarea id="references" placeholder="Please provide one or two business references, including company name and contact person." required value={references} onChange={(e) => setReferences(e.target.value)} disabled={isLoading} />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Submitting Request...' : (
                <>
                  <UserPlus className="mr-2 h-4 w-4" />
                  Submit Registration Request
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
