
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
import { useState } from 'react';

export default function AdminRegistrationsPage() {
  const { toast } = useToast();
  const [requests, setRequests] = useState(mockPendingRegistrations);

  const handleApprove = (id: string) => {
    setRequests(prev => prev.filter(req => req.id !== id));
    toast({
      title: 'User Approved',
      description: 'The user has been approved and can now log in.',
    });
  };
  
  const handleReject = (id: string) => {
     setRequests(prev => prev.filter(req => req.id !== id));
    toast({
      variant: 'destructive',
      title: 'User Rejected',
      description: 'The registration request has been rejected.',
    });
  }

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
                    <Button variant="outline" size="sm" onClick={() => handleApprove(req.id)} className="w-24 justify-start">
                      <Check className="h-4 w-4 mr-1" /> Approve
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => handleReject(req.id)} className="w-24 justify-start">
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
