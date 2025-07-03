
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
import { Textarea } from '@/components/ui/textarea';

const initialInventory = [
  { id: 'RNG-001', jewelry_type: 'Ring', metal: '18K Gold', diamond_shape: 'Round', diamond_carat: 1.02, price: 12500, stock: 1, image: 'https://placehold.co/80x80.png' },
  { id: 'NKL-001', jewelry_type: 'Necklace', metal: 'Platinum', diamond_shape: 'Princess', diamond_carat: 2.5, price: 28000, stock: 3, image: 'https://placehold.co/80x80.png' },
  { id: 'ER-002', jewelry_type: 'Earring', metal: '14K Gold', diamond_shape: 'Cushion', diamond_carat: 0.9, price: 7800, stock: 5, image: 'https://placehold.co/80x80.png' },
];

const jewelryTypes = ["Ring", "Necklace", "Earring", "Bracelet", "Pendant", "Nosepin"];
const metalTypes = ["Gold", "Platinum", "Silver"];
const metalPurities = ["14K", "18K", "22K", "24K", "950 Platinum"];
const diamondShapes = ["Round", "Princess", "Oval", "Cushion", "Pear", "Marquise"];
const certifications = ["GIA", "IGI", "SGL", "None"];
const occasions = ["Wedding", "Engagement", "Daily Wear", "Gift", "Festive"];

export default function InventoryPage() {
  const { toast } = useToast();
  const [inventory, setInventory] = useState(initialInventory);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({
    jewelry_type: '',
    metal_type: '',
    metal_purity: '',
    diamond_shape: '',
    diamond_carat: '',
    price: '',
    stock: '',
    occasion: '',
    certification: '',
    description: '',
  });
  const [imageFile, setImageFile] = useState<File | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setNewProduct(prev => ({ ...prev, [id]: value }));
  };

  const handleSelectChange = (id: string, value: string) => {
    setNewProduct(prev => ({ ...prev, [id]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const newId = `PROD-${(inventory.length + 1).toString().padStart(3, '0')}`;
    const newItem = {
      id: newId,
      jewelry_type: newProduct.jewelry_type,
      metal: `${newProduct.metal_purity} ${newProduct.metal_type}`,
      diamond_shape: newProduct.diamond_shape,
      diamond_carat: parseFloat(newProduct.diamond_carat),
      price: parseInt(newProduct.price, 10),
      stock: parseInt(newProduct.stock, 10),
      image: imageFile ? URL.createObjectURL(imageFile) : 'https://placehold.co/80x80.png',
    };

    setInventory(prev => [...prev, newItem]);
    toast({
      title: 'Success!',
      description: `Product ${newId} has been added to your inventory.`,
    });

    // Reset form
    setNewProduct({ jewelry_type: '', metal_type: '', metal_purity: '', diamond_shape: '', diamond_carat: '', price: '', stock: '', occasion: '', certification: '', description: '' });
    setImageFile(null);
    setIsDialogOpen(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Product Inventory</h1>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Upload className="mr-2 h-4 w-4" /> Add Product
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-2xl">
            <form onSubmit={handleAddProduct}>
              <DialogHeader>
                <DialogTitle className="font-headline text-2xl">Add New Product</DialogTitle>
                <DialogDescription>Fill in the details for your new jewelry product.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-6 py-4 max-h-[70vh] overflow-y-auto pr-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="image">Product Image</Label>
                    <Input id="image" type="file" onChange={handleFileChange} />
                  </div>
                   <div>
                    <Label htmlFor="jewelry_type">Jewelry Type</Label>
                    <Select value={newProduct.jewelry_type} onValueChange={(value) => handleSelectChange('jewelry_type', value)}><SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger><SelectContent>{jewelryTypes.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent></Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="metal_type">Metal Type</Label>
                    <Select value={newProduct.metal_type} onValueChange={(value) => handleSelectChange('metal_type', value)}><SelectTrigger><SelectValue placeholder="Select metal" /></SelectTrigger><SelectContent>{metalTypes.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}</SelectContent></Select>
                  </div>
                  <div>
                    <Label htmlFor="metal_purity">Metal Purity</Label>
                    <Select value={newProduct.metal_purity} onValueChange={(value) => handleSelectChange('metal_purity', value)}><SelectTrigger><SelectValue placeholder="Select purity" /></SelectTrigger><SelectContent>{metalPurities.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent></Select>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                   <div>
                    <Label htmlFor="diamond_shape">Diamond Shape</Label>
                    <Select value={newProduct.diamond_shape} onValueChange={(value) => handleSelectChange('diamond_shape', value)}><SelectTrigger><SelectValue placeholder="Select shape" /></SelectTrigger><SelectContent>{diamondShapes.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent></Select>
                  </div>
                  <div>
                    <Label htmlFor="diamond_carat">Diamond Carat</Label>
                    <Input id="diamond_carat" type="number" step="0.01" value={newProduct.diamond_carat} onChange={handleInputChange} />
                  </div>
                  <div>
                    <Label htmlFor="certification">Certification</Label>
                    <Select value={newProduct.certification} onValueChange={(value) => handleSelectChange('certification', value)}><SelectTrigger><SelectValue placeholder="Select lab" /></SelectTrigger><SelectContent>{certifications.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}</SelectContent></Select>
                  </div>
                </div>

                 <div>
                  <Label htmlFor="occasion">Occasion</Label>
                  <Select value={newProduct.occasion} onValueChange={(value) => handleSelectChange('occasion', value)}><SelectTrigger><SelectValue placeholder="Select occasion" /></SelectTrigger><SelectContent>{occasions.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent></Select>
                </div>

                 <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="e.g. Classic solitaire engagement ring..." value={newProduct.description} onChange={handleInputChange} />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="price">Price (USD)</Label>
                      <Input id="price" type="number" value={newProduct.price} onChange={handleInputChange} placeholder="e.g. 12500" />
                    </div>
                    <div>
                      <Label htmlFor="stock">Stock Quantity</Label>
                      <Input id="stock" type="number" value={newProduct.stock} onChange={handleInputChange} placeholder="e.g. 10" />
                    </div>
                </div>
              </div>
              <DialogFooter className="mt-4">
                <Button type="submit">Save Product</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product ID</TableHead>
              <TableHead>Image</TableHead>
              <TableHead>Jewelry Type</TableHead>
              <TableHead>Metal</TableHead>
              <TableHead>Diamond</TableHead>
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
                  <Image src={item.image} alt={item.jewelry_type} width={40} height={40} className="rounded-md" data-ai-hint="jewelry" />
                </TableCell>
                <TableCell>{item.jewelry_type}</TableCell>
                <TableCell>{item.metal}</TableCell>
                <TableCell>{`${item.diamond_shape} ${item.diamond_carat.toFixed(2)}ct`}</TableCell>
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
