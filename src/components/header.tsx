
'use client';

import Link from 'next/link';
import { Diamond, Search, PanelLeft, Globe, Heart, ShoppingCart, UserCircle, ChevronDown, UserPlus, LogIn, Share2, LogOut, LayoutDashboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu"
import { Badge } from '@/components/ui/badge';
import { useAppContext } from '@/context/AppContext';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from './ui/skeleton';
import { diamonds } from '@/lib/data';
import Image from 'next/image';
import { ScrollArea } from './ui/scroll-area';

const solutions = [
  {
    title: 'B2B Sales Tool',
    description: 'Sell more with powerful share & quote features',
  },
  {
    title: 'B2B Web & Mobile Apps',
    description: 'Easily manage & sell your wholesale goods to your network',
  },
  {
    title: 'Advanced B2B Solutions',
    description: 'Help customers sell your goods, integrate your CRM/ERP, and custom solutions',
  },
  {
    title: 'Build Your Own Marketplace',
    description: 'Showcase inventory from multiple suppliers to your network',
  },
  {
    title: 'Jewelry Builder/Configurators',
    description: 'Let customers customize & build their own Jewelry',
  },
  {
    title: 'Auction Mobile Apps',
    description: 'Run live auctions with advanced price controls',
  },
];

const languages = [
  "English", "Español", "Français", "Deutsch", "中文 (Mandarin)", "日本語", 
  "Русский", "Português", "العربية", "हिन्दी", "বাংলা", "Italiano", "Nederlands", 
  "한국어", "Türkçe", "Tiếng Việt", "Polski", "Svenska", "Norsk", "Dansk", "Suomi"
];

const currencies = [
  { code: 'USD', name: 'United States Dollar' },
  { code: 'EUR', name: 'Euro' },
  { code: 'JPY', name: 'Japanese Yen' },
  { code: 'GBP', name: 'British Pound Sterling' },
  { code: 'AUD', name: 'Australian Dollar' },
  { code: 'CAD', name: 'Canadian Dollar' },
  { code: 'CHF', name: 'Swiss Franc' },
  { code: 'CNY', name: 'Chinese Yuan' },
  { code: 'SEK', name: 'Swedish Krona' },
  { code: 'NZD', name: 'New Zealand Dollar' },
  { code: 'MXN', name: 'Mexican Peso' },
  { code: 'SGD', name: 'Singapore Dollar' },
  { code: 'HKD', name: 'Hong Kong Dollar' },
  { code: 'NOK', name: 'Norwegian Krone' },
  { code: 'KRW', name: 'South Korean Won' },
  { code: 'TRY', name: 'Turkish Lira' },
  { code: 'RUB', name: 'Russian Ruble' },
  { code: 'INR', name: 'Indian Rupee' },
  { code: 'BRL', name: 'Brazilian Real' },
  { code: 'ZAR', name: 'South African Rand' },
  { code: 'DKK', name: 'Danish Krone' },
];


export default function Header() {
  const { cartItems, toggleChat, user, isLoadingAuth, logout, likedItems } = useAppContext();
  const { toast } = useToast();
  const likedDiamonds = diamonds.filter(d => likedItems.has(d.id));

  const handleShare = async () => {
    const shareData = {
      title: 'Rare Diamonds',
      text: 'Discover the world\'s most exclusive diamond marketplace.',
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        toast({
          title: 'Link Copied!',
          description: 'The page URL has been copied to your clipboard.',
        });
      }
    } catch (error) {
      console.error('Error sharing:', error);
      toast({
        variant: 'destructive',
        title: 'Sharing Failed',
        description: 'Could not share or copy the link.',
      });
    }
  };


  return (
    <header className="bg-card border-b sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="md:hidden">
              <PanelLeft />
            </Button>
            <Link href="/" className="flex items-center gap-2 text-2xl font-headline">
              <Diamond className="h-6 w-6" />
              <span>Rare Diamonds</span>
            </Link>
          </div>
          
          <div className="flex-1 max-w-xl mx-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search all diamonds..." className="pl-9" />
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost">
                  Solutions
                  <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel>B2B - Wholesale</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {solutions.map((solution) => (
                  <DropdownMenuItem key={solution.title} className="flex-col items-start gap-1 py-2 cursor-pointer">
                    <div className="font-semibold">{solution.title}</div>
                    <div className="text-xs text-muted-foreground whitespace-normal">{solution.description}</div>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost">
                  <Globe className="mr-1" />
                  English
                  <ChevronDown className="ml-1" />
                </Button>
              </DropdownMenuTrigger>
               <DropdownMenuContent>
                <ScrollArea className="h-72 w-48">
                  {languages.map((lang) => (
                    <DropdownMenuItem key={lang}>{lang}</DropdownMenuItem>
                  ))}
                </ScrollArea>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost">
                  USD
                  <ChevronDown className="ml-1" />
                </Button>
              </DropdownMenuTrigger>
               <DropdownMenuContent>
                <ScrollArea className="h-72 w-56">
                  {currencies.map((currency) => (
                     <DropdownMenuItem key={currency.code}>{`${currency.code} - ${currency.name}`}</DropdownMenuItem>
                  ))}
                </ScrollArea>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" size="icon" onClick={handleShare}>
              <Share2 />
            </Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                 <Button variant="ghost" size="icon" className="relative">
                    <Heart />
                    {likedItems.size > 0 && (
                      <Badge className="absolute -top-1 -right-1 px-1.5 py-0.5 h-auto leading-none">{likedItems.size}</Badge>
                    )}
                  </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel>Liked Items</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {likedDiamonds.length > 0 ? (
                  <>
                    <ScrollArea className="h-[400px]">
                      {likedDiamonds.map(diamond => (
                        <DropdownMenuItem key={diamond.id} className="p-0">
                          <Link href={`/products/${diamond.id}`} className="flex items-center gap-3 p-2 w-full">
                            <Image
                              src={diamond.image}
                              alt={diamond.shape}
                              width={40}
                              height={40}
                              className="rounded-md border"
                              data-ai-hint={diamond.hint}
                            />
                            <div className="text-xs flex-grow">
                              <p className="font-semibold">{`${diamond.shape} ${diamond.carat.toFixed(2)}ct ${diamond.color} ${diamond.clarity}`}</p>
                              <p className="text-muted-foreground">${diamond.price.toLocaleString()}</p>
                            </div>
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </ScrollArea>
                  </>
                ) : (
                  <div className="text-center text-sm text-muted-foreground py-4 px-2">
                    <p>No liked items yet.</p>
                    <p className="text-xs">Click the heart on a product to save it.</p>
                  </div>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart />
                {cartItems.size > 0 && (
                  <Badge className="absolute -top-1 -right-1 px-1.5 py-0.5 h-auto leading-none">{cartItems.size}</Badge>
                )}
              </Button>
            </Link>
            
            {isLoadingAuth ? (
              <Skeleton className="h-10 w-10 rounded-full" />
            ) : user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <UserCircle />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                   <DropdownMenuLabel>My Account</DropdownMenuLabel>
                   <DropdownMenuItem asChild>
                    <Link href="/supplier/dashboard">
                      <LayoutDashboard className="mr-2 h-4 w-4" />
                      <span>Supplier Portal</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Logout</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <UserCircle />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                   <DropdownMenuItem asChild>
                    <Link href="/login">
                      <LogIn className="mr-2 h-4 w-4" />
                      <span>Login</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/register">
                      <UserPlus className="mr-2 h-4 w-4" />
                      <span>Register</span>
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            <Button onClick={toggleChat}>Live chat</Button>
          </div>
        </div>
      </div>
    </header>
  );
}
