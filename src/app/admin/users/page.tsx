
'use client';

import { mockUsers } from '@/lib/adminData';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';

// This is a standardized user type for display purposes
type DisplayUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  company: string;
  dateJoined: string;
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<DisplayUser[]>([]);

  useEffect(() => {
    // This effect runs on the client, so localStorage is available.
    const storedApprovedUsers: any[] = JSON.parse(localStorage.getItem('approvedUsers') || '[]');
    const allUsersMap = new Map<string, DisplayUser>();

    // Add mock users first as a base
    mockUsers.forEach(user => {
      allUsersMap.set(user.email, user);
    });

    // Add/overwrite with users from localStorage, mapping fields to ensure consistency
    storedApprovedUsers.forEach(approvedUser => {
      allUsersMap.set(approvedUser.email, {
        id: approvedUser.id,
        name: approvedUser.contactName,
        email: approvedUser.email,
        role: approvedUser.role,
        company: approvedUser.companyName,
        dateJoined: approvedUser.date,
      });
    });

    setUsers(Array.from(allUsersMap.values()));
  }, []);


  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">User Management</h1>
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Date Joined</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.email}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback>{user.name ? user.name.charAt(0).toUpperCase() : '?'}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{user.name || 'Unnamed User'}</div>
                      <div className="text-muted-foreground text-xs">{user.email}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={user.role === 'Supplier' ? 'secondary' : 'outline'}>
                    {user.role}
                  </Badge>
                </TableCell>
                <TableCell>{user.company}</TableCell>
                <TableCell>{user.dateJoined}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">View Details</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
