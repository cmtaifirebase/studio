
'use client';

import { mockPendingRegistrations } from '@/lib/adminData';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Check, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect } from 'react';

// Define the type for a registration request to ensure consistency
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

export default function AdminRegistrationsPage() {
  const { toast } = useToast();
  const [requests, setRequests] = useState<RegistrationRequest[]>(mockPendingRegistrations);

  // Load requests from localStorage on component mount
  useEffect(() => {
    try {
      const storedRequests: RegistrationRequest[] = JSON.parse(localStorage.getItem('pendingRegistrations') || '[]');
      // Combine mock data with stored data, ensuring no duplicates by ID
      const allRequests = [...mockPendingRegistrations];
      const mockIds = new Set(mockPendingRegistrations.map(r => r.id));
      for (const req of storedRequests) {
        if (!mockIds.has(req.id)) {
          allRequests.push(req);
        }
      }
      setRequests(allRequests);
    } catch (error) {
      console.error("Failed to load registration requests from localStorage:", error);
      setRequests(mockPendingRegistrations);
    }
  }, []);

  const updateLocalStorage = (updatedRequests: RegistrationRequest[]) => {
      // Filter out the initial mock data before saving back to localStorage
      const mockIds = new Set(mockPendingRegistrations.map(r => r.id));
      const requestsToStore = updatedRequests.filter(req => !mockIds.has(req.id));
      localStorage.setItem('pendingRegistrations', JSON.stringify(requestsToStore));
  }

  const handleAction = (id: string, action: 'approve' | 'reject') => {
    const updatedRequests = requests.filter(req => req.id !== id);
    setRequests(updatedRequests);
    updateLocalStorage(updatedRequests);

    if (action === 'approve') {
      toast({
        title: 'User Approved',
        description: 'The user has been approved and can now log in.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'User Rejected',
        description: 'The registration request has been rejected.',
      });
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Pending Registrations</h1>
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Company & Contact</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>References</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {requests.length > 0 ? requests.map((req) => (
              <TableRow key={req.id}>
                <TableCell>
                  <div className="font-medium">{req.companyName}</div>
                  <div className="text-sm text-muted-foreground">{req.companyAddress}</div>
                  <div className="text-xs font-mono text-muted-foreground mt-1">Reg #: {req.registrationNumber}</div>
                  <div className="font-medium mt-2 pt-2 border-t">{req.contactName}</div>
                  <div className="text-sm text-muted-foreground">{req.email}</div>
                </TableCell>
                <TableCell>
                  <Badge variant={req.role === 'Supplier' ? 'secondary' : 'outline'}>{req.role}</Badge>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground max-w-xs whitespace-pre-wrap">{req.references}</TableCell>
                <TableCell>{req.date}</TableCell>
                <TableCell className="text-right">
                  <div className="flex flex-col gap-2 justify-end items-end">
                    <Button variant="outline" size="sm" onClick={() => handleAction(req.id, 'approve')} className="w-24 justify-start">
                      <Check className="h-4 w-4 mr-1" /> Approve
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => handleAction(req.id, 'reject')} className="w-24 justify-start">
                      <X className="h-4 w-4 mr-1" /> Reject
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            )) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center h-24 text-muted-foreground">
                  No pending registration requests.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
