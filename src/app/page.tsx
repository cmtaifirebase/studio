'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import {
  Filter,
  List,
  Heart,
  GitCompareArrows,
  Download,
  ShoppingCart,
  Search,
  ChevronDown
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const diamonds = [
  { id: 1, igi: '587305301', stockId: '1259-156A', shape: 'Round', carat: 0.5, color: 'F', clarity: 'VS1', cut: 'EX EX EX', measurements: '5.07-5.09 x 3.18', details: 'T 58% D 63% R 1.00', tags: ['No shade', 'Excellent luster', '100% eye clean'], price: 875.38, discount: 87.48, image: 'https://placehold.co/300x300.png', hint: 'round diamond' },
  { id: 2, igi: '585320032', stockId: '128-66A', shape: 'Round', carat: 0.5, color: 'E', clarity: 'VS1', cut: 'EX EX EX', measurements: '5.04-5.08 x 3.17', details: 'T 59% D 62% R 0.99', tags: ['No shade', 'Excellent luster', '100% eye clean'], price: 966.51, discount: 82.72, image: 'https://placehold.co/300x300.png', hint: 'round diamond' },
  { id: 3, igi: '585319963', stockId: '131-9A', shape: 'Round', carat: 0.5, color: 'E', clarity: 'VS1', cut: 'EX EX EX', measurements: '5.05-5.11 x 3.17', details: 'T 56% D 63% R 0.99', tags: ['No shade', 'Excellent luster', '100% eye clean'], price: 976.56, discount: 77.18, image: 'https://placehold.co/300x300.png', hint: 'round diamond' },
  { id: 4, igi: '574334473', stockId: '287806', shape: 'Round', carat: 0.51, color: 'E', clarity: 'VS1', cut: 'EX EX EX', measurements: '5.10-5.12 x 3.20', details: 'T 58% D 63% R 0.99', tags: ['No shade', 'Excellent luster', '100% eye clean'], price: 1017.56, discount: 76.02, image: 'https://placehold.co/300x300.png', hint: 'round diamond' },
  { id: 5, igi: '1206011112', stockId: 'SN12060', shape: 'Round', carat: 0.53, color: 'E', clarity: 'VS1', cut: 'EX EX EX', measurements: '5.12-5.16 x 3.21', details: 'T 57% D 62% R 0.99', tags: ['No shade', 'Excellent luster', '100% eye clean'], price: 1054.74, discount: 75.20, image: 'https://placehold.co/300x300.png', hint: 'round diamond' },
  { id: 6, igi: '587305302', stockId: '1259-157A', shape: 'Princess', carat: 0.72, color: 'G', clarity: 'VVS2', cut: 'VG VG VG', measurements: '5.50-5.55 x 3.90', details: 'T 68% D 65% R 1.02', tags: ['Faint shade', 'Very good luster'], price: 1250.00, discount: 70.50, image: 'https://placehold.co/300x300.png', hint: 'princess diamond' },
];

export default function DiamondSearchPage() {
  const { toast } = useToast();
  const [likedItems, setLikedItems] = useState(new Set<number>());
  const [cartItems, setCartItems] = useState(new Set<number>());

  const handleToggleLike = (diamondId: number) => {
    setLikedItems(prevLiked => {
      const newLiked = new Set(prevLiked);
      if (newLiked.has(diamondId)) {
        newLiked.delete(diamondId);
        toast({ title: "Removed from liked items." });
      } else {
        newLiked.add(diamondId);
        toast({ title: "Added to liked items!" });
      }
      return newLiked;
    });
  };

  const handleAddToCart = (diamondId: number) => {
    if (cartItems.has(diamondId)) {
      toast({
        variant: "default",
        title: "Already in Cart",
        description: "This diamond is already in your shopping cart.",
      });
      return;
    }
    setCartItems(prevCart => {
      const newCart = new Set(prevCart);
      newCart.add(diamondId);
      toast({
        title: "Added to Cart!",
        description: "The diamond has been added to your cart.",
      });
      return newCart;
    });
  };
  
  return (
    <div className="bg-background">
      <div className="container mx-auto py-6 px-4">
        <Tabs defaultValue="natural">
          <TabsList className="bg-transparent p-0 border-b border-border rounded-none">
            <TabsTrigger value="natural" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">Natural diamonds</TabsTrigger>
            <TabsTrigger value="lab" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">Lab-grown diamonds</TabsTrigger>
            <TabsTrigger value="gemstones" className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">Gemstones <Badge variant="outline" className="ml-2">New!</Badge></TabsTrigger>
          </TabsList>
          <TabsContent value="natural" className="mt-6">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-bold">Natural diamonds</h1>
                <p className="text-muted-foreground">1,419,512 results</p>
              </div>
              <div className="flex items-center gap-2">
                <Select defaultValue="recent">
                  <SelectTrigger className="w-[180px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recent">Sort: Recently added</SelectItem>
                    <SelectItem value="price_asc">Price: Low to High</SelectItem>
                    <SelectItem value="price_desc">Price: High to Low</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="ghost">Saved searches</Button>
                <Button variant="ghost"><List className="mr-2" /> List view</Button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-6 p-4 border rounded-lg">
                <Button variant="outline"><Filter className="mr-2" /> All filters</Button>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Enter cert. number, Stock ID..." className="pl-9 w-64" />
                </div>
                <Button variant="outline" size="sm">Has photos</Button>
                <Button variant="outline" size="sm">Has videos</Button>
                <Button variant="outline" size="sm">Returnable</Button>
                <Button variant="outline" size="sm">My stock only</Button>
            </div>


            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {diamonds.map((diamond) => {
                const isLiked = likedItems.has(diamond.id);
                const isInCart = cartItems.has(diamond.id);
                
                return (
                <Card key={diamond.id} className="overflow-hidden group flex flex-col text-sm">
                  <div className="p-2 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <Checkbox id={`select-${diamond.id}`} />
                      <label htmlFor={`select-${diamond.id}`} className="font-medium">Select</label>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleToggleLike(diamond.id)}>
                        <Heart className={cn("w-4 h-4", isLiked && "fill-red-500 text-red-500")} />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8"><GitCompareArrows className="w-4 h-4" /></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8"><Download className="w-4 h-4" /></Button>
                    </div>
                  </div>
                  <CardContent className="p-0">
                    <Image
                      src={diamond.image}
                      alt={diamond.shape}
                      width={300}
                      height={300}
                      className="w-full object-cover aspect-square group-hover:scale-105 transition-transform duration-300"
                      data-ai-hint={diamond.hint}
                    />
                  </CardContent>
                  <div className="p-3 flex-grow flex flex-col">
                    <div className="text-xs text-muted-foreground mb-2">
                      <span>IGI {diamond.igi}</span> • <span>Stock ID {diamond.stockId}</span>
                    </div>
                    <p className="font-bold mb-1">{`${diamond.shape} ${diamond.carat.toFixed(2)}ct ${diamond.color} ${diamond.clarity} ${diamond.cut}`}</p>
                    <p className="text-muted-foreground text-xs mb-2">{diamond.measurements}</p>
                    <p className="text-muted-foreground text-xs mb-3">{diamond.details}</p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {diamond.tags.map(tag => <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>)}
                    </div>
                    <div className="flex-grow"></div>
                    <div className="text-xs text-muted-foreground mb-2">Express Delivery 1-2 business days</div>
                    <div className="flex items-center gap-2 text-xs mb-3">
                      <Checkbox id={`returnable-${diamond.id}`} />
                      <label htmlFor={`returnable-${diamond.id}`}>Add returnable option</label>
                    </div>
                    <div className="flex items-baseline gap-2 mb-3">
                       <div className="text-lg font-bold">${diamond.price.toLocaleString()}</div>
                       <Badge className="bg-accent/20 text-accent hover:bg-accent/30">-{diamond.discount.toFixed(2)}%</Badge>
                    </div>
                    <Button 
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                      onClick={() => handleAddToCart(diamond.id)}
                      disabled={isInCart}
                    >
                      <ShoppingCart size={16} className="mr-2" />
                      {isInCart ? 'Added to cart' : 'Add to cart'}
                    </Button>
                  </div>
                </Card>
              )})}
            </div>
          </TabsContent>
          <TabsContent value="lab">Lab-grown diamonds content goes here.</TabsContent>
          <TabsContent value="gemstones">Gemstones content goes here.</TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
