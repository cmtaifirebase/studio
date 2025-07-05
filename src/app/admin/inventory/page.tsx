
'use client';

import { useCurrency } from '@/context/CurrencyContext';
import { diamonds } from '@/lib/data';
import Image from 'next/image';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { useState } from 'react';

export default function AdminInventoryPage() {
  const { formatPrice } = useCurrency();
  const [search, setSearch] = useState('');

  const filteredDiamonds = diamonds.filter(
    (d) =>
      d.stockId.toLowerCase().includes(search.toLowerCase()) ||
      d.supplierId.toLowerCase().includes(search.toLowerCase()) ||
      d.shape.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Marketplace Inventory</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by Stock ID, Supplier..."
            className="pl-9 w-64"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="border rounded-lg mt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Stock ID</TableHead>
              <TableHead>Image</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Supplier ID</TableHead>
              <TableHead className="text-right">Price</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredDiamonds.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-mono text-sm">{item.stockId}</TableCell>
                <TableCell>
                  <Image src={item.image} alt={item.shape} width={40} height={40} className="rounded-md" data-ai-hint={item.hint} />
                </TableCell>
                <TableCell>
                  <div className="font-medium">{`${item.carat.toFixed(2)}ct ${item.shape} ${item.color} ${item.clarity}`}</div>
                  <div className="text-muted-foreground text-xs">{item.certification}</div>
                </TableCell>
                <TableCell className="font-mono text-sm">{item.supplierId}</TableCell>
                <TableCell className="text-right">{formatPrice(item.price)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
