'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Diamond, Search, Filter } from 'lucide-react';

const diamonds = [
  { id: 1, shape: 'Round', carat: 1.02, color: 'D', clarity: 'VVS1', cut: 'Excellent', lab: 'GIA', price: 12500, image: 'https://placehold.co/600x400.png', hint: 'round diamond' },
  { id: 2, shape: 'Princess', carat: 2.5, color: 'E', clarity: 'VS2', cut: 'Very Good', lab: 'IGI', price: 28000, image: 'https://placehold.co/600x400.png', hint: 'princess diamond' },
  { id: 3, shape: 'Cushion', carat: 0.9, color: 'F', clarity: 'SI1', cut: 'Excellent', lab: 'GIA', price: 7800, image: 'https://placehold.co/600x400.png', hint: 'cushion diamond' },
  { id: 4, shape: 'Emerald', carat: 3.1, color: 'D', clarity: 'IF', cut: 'Excellent', lab: 'GIA', price: 75000, image: 'https://placehold.co/600x400.png', hint: 'emerald diamond' },
  { id: 5, shape: 'Oval', carat: 1.75, color: 'G', clarity: 'VVS2', cut: 'Very Good', lab: 'HRD', price: 19000, image: 'https://placehold.co/600x400.png', hint: 'oval diamond' },
  { id: 6, shape: 'Radiant', carat: 1.2, color: 'E', clarity: 'VS1', cut: 'Excellent', lab: 'GIA', price: 14500, image: 'https://placehold.co/600x400.png', hint: 'radiant diamond' },
  { id: 7, shape: 'Marquise', carat: 0.85, color: 'H', clarity: 'SI2', cut: 'Good', lab: 'IGI', price: 4500, image: 'https://placehold.co/600x400.png', hint: 'marquise diamond' },
  { id: 8, shape: 'Pear', carat: 2.0, color: 'F', clarity: 'VVS1', cut: 'Excellent', lab: 'GIA', price: 32000, image: 'https://placehold.co/600x400.png', hint: 'pear diamond' },
  { id: 9, shape: 'Asscher', carat: 1.5, color: 'I', clarity: 'VS2', cut: 'Very Good', lab: 'GIA', price: 15500, image: 'https://placehold.co/600x400.png', hint: 'asscher diamond' },
];

const shapes = ["Round", "Princess", "Cushion", "Emerald", "Oval", "Radiant", "Asscher", "Marquise", "Heart", "Pear"];
const qualities = ["Excellent", "Very Good", "Good", "Fair"];
const colors = ["D", "E", "F", "G", "H", "I"];
const clarities = ["IF", "VVS1", "VVS2", "VS1", "VS2", "SI1", "SI2"];
const labs = ["GIA", "IGI", "HRD", "AGS"];

export default function DiamondSearchPage() {
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [caratRange, setCaratRange] = useState([0, 5]);

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl font-bold text-gray-800">Find Your Perfect Diamond</h1>
        <p className="text-lg text-muted-foreground mt-2">The world's finest diamonds, available for you.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter size={20} />
                <span>Filter Diamonds</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="shape">Shape</Label>
                <Select>
                  <SelectTrigger id="shape"><SelectValue placeholder="Any Shape" /></SelectTrigger>
                  <SelectContent>{shapes.map(s => <SelectItem key={s} value={s.toLowerCase()}>{s}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Carat</Label>
                <Slider value={caratRange} onValueChange={setCaratRange} min={0} max={10} step={0.1} />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>{caratRange[0].toFixed(1)} ct</span>
                  <span>{caratRange[1].toFixed(1)} ct</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Price Range</Label>
                <Slider value={priceRange} onValueChange={setPriceRange} min={0} max={200000} step={100} />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>${priceRange[0].toLocaleString()}</span>
                  <span>${priceRange[1].toLocaleString()}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cut">Cut</Label>
                  <Select><SelectTrigger id="cut"><SelectValue placeholder="Any" /></SelectTrigger><SelectContent>{qualities.map(q => <SelectItem key={q} value={q}>{q}</SelectItem>)}</SelectContent></Select>
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="color">Color</Label>
                  <Select><SelectTrigger id="color"><SelectValue placeholder="Any" /></SelectTrigger><SelectContent>{colors.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent></Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="clarity">Clarity</Label>
                  <Select><SelectTrigger id="clarity"><SelectValue placeholder="Any" /></SelectTrigger><SelectContent>{clarities.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent></Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lab">Lab</Label>
                  <Select><SelectTrigger id="lab"><SelectValue placeholder="Any" /></SelectTrigger><SelectContent>{labs.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}</SelectContent></Select>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full">
                <Search className="mr-2 h-4 w-4" />
                Search
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {diamonds.map((diamond) => (
                    <Card key={diamond.id} className="overflow-hidden group flex flex-col">
                        <CardHeader className="p-0">
                            <Image
                                src={diamond.image}
                                alt={diamond.shape}
                                width={400}
                                height={300}
                                className="rounded-t-lg w-full object-cover aspect-[4/3] group-hover:scale-105 transition-transform duration-300"
                                data-ai-hint={diamond.hint}
                            />
                        </CardHeader>
                        <CardContent className="p-4 space-y-2 flex-grow">
                            <CardTitle className="text-xl font-headline">{diamond.shape} - {diamond.carat.toFixed(2)} ct</CardTitle>
                            <CardDescription>
                                {diamond.cut} Cut • {diamond.color} Color • {diamond.clarity} Clarity • {diamond.lab}
                            </CardDescription>
                            <div className="text-2xl font-bold pt-2">${diamond.price.toLocaleString()}</div>
                        </CardContent>
                        <CardFooter className="p-4 pt-0">
                            <Button className="w-full" variant="default">
                                <Diamond size={16} className="mr-2"/>
                                Buy Now
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
}
