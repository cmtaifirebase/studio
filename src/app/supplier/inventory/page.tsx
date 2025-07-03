'use client';

import { useState } from 'react';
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
import { useToast } from '@/hooks/use-toast';

const initialInventory = [
  { id: 'D001', shape: 'Round', carat: 1.02, color: 'D', clarity: 'VVS1', cut: 'Excellent', lab: 'GIA', price: 12500, stock: 1, image: 'https://placehold.co/80x80.png' },
  { id: 'D002', shape: 'Princess', carat: 2.5, color: 'E', clarity: 'VS2', cut: 'Very Good', lab: 'IGI', price: 28000, stock: 3, image: 'https://placehold.co/80x80.png' },
  { id: 'D003', shape: 'Cushion', carat: 0.9, color: 'F', clarity: 'SI1', cut: 'Excellent', lab: 'GIA', price: 7800, stock: 5, image: 'https://placehold.co/80x80.png' },
];

const shapes = ["Round", "Princess", "Cushion", "Emerald", "Oval", "Radiant", "Asscher", "Marquise", "Heart", "Pear"];
const qualities = ["Excellent", "Very Good", "Good", "Fair"];
const colors = ["D", "E", "F", "G", "H", "I"];
const clarities = ["IF", "VVS1", "VVS2", "VS1", "VS2", "SI1", "SI2"];
const labs = ["GIA", "IGI", "HRD", "AGS"];

export default function InventoryPage() {
  const { toast } = useToast();
  const [inventory, setInventory] = useState(initialInventory);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newDiamond, setNewDiamond] = useState({
    shape: '', carat: '', price: '', stock: '',
    cut: '', color: '', clarity: '', lab: ''
  });
  const [imageFile, setImageFile] = useState<File | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setNewDiamond(prev => ({ ...prev, [id]: value }));
  };

  const handleSelectChange = (id: string, value: string) => {
    setNewDiamond(prev => ({ ...prev, [id]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleUploadDiamond = (e: React.FormEvent) => {
    e.preventDefault();
    const allFieldsFilled = Object.values(newDiamond).every(field => field !== '');
    if (!allFieldsFilled) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please fill out all fields to upload a diamond.',
      });
      return;
    }

    const newId = `D${(inventory.length + 1).toString().padStart(3, '0')}`;
    const newItem = {
      id: newId,
      shape: newDiamond.shape,
      carat: parseFloat(newDiamond.carat),
      cut: newDiamond.cut,
      color: newDiamond.color,
      clarity: newDiamond.clarity,
      lab: newDiamond.lab,
      price: parseInt(newDiamond.price, 10),
      stock: parseInt(newDiamond.stock, 10),
      image: imageFile ? URL.createObjectURL(imageFile) : 'https://placehold.co/80x80.png',
    };

    setInventory(prev => [...prev, newItem]);
    toast({
      title: 'Success!',
      description: `Diamond ${newId} has been added to your inventory.`,
    });

    setNewDiamond({ shape: '', carat: '', price: '', stock: '', cut: '', color: '', clarity: '', lab: '' });
    setImageFile(null);
    setIsDialogOpen(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-headline text-4xl">My Inventory</h1>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Upload className="mr-2 h-4 w-4" /> Upload Diamond
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <form onSubmit={handleUploadDiamond}>
              <DialogHeader>
                <DialogTitle className="font-headline text-2xl">Upload New Diamond</DialogTitle>
                <DialogDescription>Fill in the details below to add a new diamond to your inventory.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="image" className="text-right">Image</Label>
                  <Input id="image" type="file" className="col-span-3" onChange={handleFileChange} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="shape">Shape</Label>
                    <Select value={newDiamond.shape} onValueChange={(value) => handleSelectChange('shape', value)}><SelectTrigger id="shape"><SelectValue placeholder="Select shape" /></SelectTrigger><SelectContent>{shapes.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent></Select>
                  </div>
                   <div>
                    <Label htmlFor="carat">Carat</Label>
                    <Input id="carat" type="number" step="0.01" value={newDiamond.carat} onChange={handleInputChange} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="cut">Cut</Label>
                    <Select value={newDiamond.cut} onValueChange={(value) => handleSelectChange('cut', value)}><SelectTrigger id="cut"><SelectValue placeholder="Select cut" /></SelectTrigger><SelectContent>{qualities.map(q => <SelectItem key={q} value={q}>{q}</SelectItem>)}</SelectContent></Select>
                  </div>
                  <div>
                    <Label htmlFor="color">Color</Label>
                    <Select value={newDiamond.color} onValueChange={(value) => handleSelectChange('color', value)}><SelectTrigger id="color"><SelectValue placeholder="Select color" /></SelectTrigger><SelectContent>{colors.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent></Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="clarity">Clarity</Label>
                    <Select value={newDiamond.clarity} onValueChange={(value) => handleSelectChange('clarity', value)}><SelectTrigger id="clarity"><SelectValue placeholder="Select clarity" /></SelectTrigger><SelectContent>{clarities.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent></Select>
                  </div>
                  <div>
                    <Label htmlFor="lab">Lab</Label>
                    <Select value={newDiamond.lab} onValueChange={(value) => handleSelectChange('lab', value)}><SelectTrigger id="lab"><SelectValue placeholder="Select lab" /></SelectTrigger><SelectContent>{labs.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}</SelectContent></Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="price">Price ($)</Label>
                      <Input id="price" type="number" value={newDiamond.price} onChange={handleInputChange} />
                    </div>
                    <div>
                      <Label htmlFor="stock">Stock</Label>
                      <Input id="stock" type="number" value={newDiamond.stock} onChange={handleInputChange} />
                    </div>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">Save Diamond</Button>
              </DialogFooter>
            </form>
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
