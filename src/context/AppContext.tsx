
'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useToast } from '@/hooks/use-toast';

interface AppContextType {
  likedItems: Set<number>;
  toggleLike: (diamondId: number) => void;
  cartItems: Set<number>;
  addToCart: (diamondId: number) => void;
  removeFromCart: (diamondId: number) => void;
  isChatOpen: boolean;
  toggleChat: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const { toast } = useToast();
  const [likedItems, setLikedItems] = useState(new Set<number>());
  const [cartItems, setCartItems] = useState(new Set<number>());
  const [isChatOpen, setIsChatOpen] = useState(false);

  const toggleLike = (diamondId: number) => {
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

  const addToCart = (diamondId: number) => {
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

  const removeFromCart = (diamondId: number) => {
    setCartItems(prevCart => {
      const newCart = new Set(prevCart);
      newCart.delete(diamondId);
      toast({
        variant: "destructive",
        title: "Removed from Cart",
        description: "The diamond has been removed from your cart.",
      });
      return newCart;
    });
  };
  
  const toggleChat = () => {
    setIsChatOpen(prev => !prev);
  };

  return (
    <AppContext.Provider value={{ likedItems, toggleLike, cartItems, addToCart, removeFromCart, isChatOpen, toggleChat }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
