'use client';

import { Button } from '@/components/ui/button';
import Image from 'next/image';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Upload, Edit, Trash2 } from 'lucide-react';

const inventory = [
  { id: 'D001', shape: 'Round', carat: 1.02, color: 'D', clarity: 'VVS1', cut: 'Excellent', lab: 'GIA', price: 12500, stock: 1, image: 'https://placehold.co/80x80.png' },
  { id: 'D002', shape: 'Princess', carat: 2.5, color: 'E', clarity: 'VS2', cut: 'Very Good', lab: 'IGI', price: 28000, stock: 3, image: 'https://placehold.co/80x80.png' },
  { id: 'D003', shape: 'Cushion', carat: 0.9, color: 'F', clarity: 'SI1', cut: 'Excellent', lab: 'GIA', price: 7800, stock: 5, image: 'https://placehold.co/80x80.png' },
];

export default function InventoryPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-headline text-4xl">My Inventory</h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Upload className="mr-2 h-4 w-4" /> Upload Diamond
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle className="font-headline text-2xl">Upload New Diamond</DialogTitle>
              <DialogDescription>
                Fill in the details below to add a new diamond to your inventory.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
               <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="image" className="text-right">Image</Label>
                <Input id="image" type="file" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="shape" className="text-right">Shape</Label>
                <Select><SelectTrigger id="shape" className="col-span-3"><SelectValue placeholder="Select shape" /></SelectTrigger><SelectContent><SelectItem value="round">Round</SelectItem></SelectContent></Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="carat" className="text-right">Carat</Label>
                <Input id="carat" type="number" step="0.01" className="col-span-3" />
              </div>
               <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="price" className="text-right">Price ($)</Label>
                <Input id="price" type="number" className="col-span-3" />
              </div>
               <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="stock" className="text-right">Stock</Label>
                <Input id="stock" type="number" className="col-span-3" />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Save Diamond</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Image</TableHead>
              <TableHead>Shape</TableHead>
              <TableHead>Carat</TableHead>
              <TableHead>Color</TableHead>
              <TableHead>Clarity</TableHead>
              <TableHead>Lab</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">Stock</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inventory.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-mono text-sm">{item.id}</TableCell>
                <TableCell>
                  <Image src={item.image} alt={item.shape} width={40} height={40} className="rounded-md" data-ai-hint="diamond" />
                </TableCell>
                <TableCell>{item.shape}</TableCell>
                <TableCell>{item.carat.toFixed(2)}</TableCell>
                <TableCell>{item.color}</TableCell>
                <TableCell>{item.clarity}</TableCell>
                <TableCell>{item.lab}</TableCell>
                <TableCell className="text-right">${item.price.toLocaleString()}</TableCell>
                <TableCell className="text-right">{item.stock}</TableCell>
                <TableCell className="text-right">
                  <div className="flex gap-2 justify-end">
                    <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive"><Trash2 className="h-4 w-4" /></Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
