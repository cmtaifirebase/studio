
'use client';

import Link from 'next/link';
import { Diamond, Search, PanelLeft, Globe, Heart, ShoppingCart, UserCircle, ChevronDown, UserPlus, LogIn, Share2, LogOut, LayoutDashboard, ShieldCheck } from 'lucide-react';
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
import { useLanguage } from '@/context/LanguageContext';
import { useCurrency } from '@/context/CurrencyContext';
import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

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


export default function Header() {
  const { cartItems, toggleChat, user, isLoadingAuth, logout, likedItems, role } = useAppContext();
  const { language, setLanguage, t, supportedLanguages } = useLanguage();
  const { currency, setCurrency, formatPrice, supportedCurrencies } = useCurrency();
  const { toast } = useToast();
  const likedDiamonds = diamonds.filter(d => likedItems.has(d.id));
  const router = useRouter();
  const searchParams = useSearchParams();
  const [headerSearchTerm, setHeaderSearchTerm] = useState(searchParams.get('q') || '');

  useEffect(() => {
    setHeaderSearchTerm(searchParams.get('q') || '');
  }, [searchParams]);
  
  const currentLanguageName = supportedLanguages.find(l => l.code === language)?.name || 'English';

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

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setHeaderSearchTerm(e.target.value);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/?q=${encodeURIComponent(headerSearchTerm.trim())}`);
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
            <form onSubmit={handleSearchSubmit}>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by ID, shape, color, clarity..."
                  className="pl-9"
                  value={headerSearchTerm}
                  onChange={handleSearchChange}
                />
              </div>
            </form>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost">
                  {t('header.solutions')}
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
                  {currentLanguageName}
                  <ChevronDown className="ml-1" />
                </Button>
              </DropdownMenuTrigger>
               <DropdownMenuContent>
                <ScrollArea className="h-72 w-48">
                  {supportedLanguages.map((lang) => (
                    <DropdownMenuItem key={lang.code} onClick={() => setLanguage(lang.code)}>{lang.name}</DropdownMenuItem>
                  ))}
                </ScrollArea>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost">
                  {currency}
                  <ChevronDown className="ml-1" />
                </Button>
              </DropdownMenuTrigger>
               <DropdownMenuContent>
                <ScrollArea className="h-72 w-56">
                  {supportedCurrencies.map((c) => (
                     <DropdownMenuItem key={c.code} onClick={() => setCurrency(c.code)}>{`${c.code} - ${c.name}`}</DropdownMenuItem>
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
                <DropdownMenuLabel>{t('header.likedItems')}</DropdownMenuLabel>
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
                              <p className="text-muted-foreground">{formatPrice(diamond.price)}</p>
                            </div>
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </ScrollArea>
                  </>
                ) : (
                  <div className="text-center text-sm text-muted-foreground py-4 px-2">
                    <p>{t('header.noLikedItems')}</p>
                    <p className="text-xs">{t('header.noLikedItemsHint')}</p>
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
                   <DropdownMenuLabel>{user.email}</DropdownMenuLabel>
                   <DropdownMenuSeparator />
                    {role === 'Supplier' && (
                       <DropdownMenuItem asChild>
                        <Link href="/supplier/dashboard">
                          <LayoutDashboard className="mr-2 h-4 w-4" />
                          <span>Supplier Portal</span>
                        </Link>
                      </DropdownMenuItem>
                    )}
                     {role === 'Buyer' && (
                       <DropdownMenuItem asChild>
                        <Link href="/?tab=my-orders">
                          <LayoutDashboard className="mr-2 h-4 w-4" />
                          <span>My Orders</span>
                        </Link>
                      </DropdownMenuItem>
                    )}
                     {role === 'Admin' && (
                       <DropdownMenuItem asChild>
                        <Link href="/admin/dashboard">
                          <ShieldCheck className="mr-2 h-4 w-4" />
                          <span>Admin Panel</span>
                        </Link>
                      </DropdownMenuItem>
                    )}
                  <DropdownMenuItem onClick={logout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>{t('header.logout')}</span>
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
                      <span>{t('header.login')}</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/register">
                      <UserPlus className="mr-2 h-4 w-4" />
                      <span>{t('header.register')}</span>
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            <Button onClick={toggleChat}>{t('header.liveChat')}</Button>
          </div>
        </div>
      </div>
    </header>
  );
}
