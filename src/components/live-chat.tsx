'use client';

import { useAppContext } from '@/context/AppContext';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Send } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function LiveChat() {
  const { isChatOpen, toggleChat } = useAppContext();

  return (
    <Sheet open={isChatOpen} onOpenChange={toggleChat}>
      <SheetContent side="right" className="flex flex-col">
        <SheetHeader>
          <SheetTitle>Live Chat Support</SheetTitle>
          <SheetDescription>
            Have a question? We're here to help!
          </SheetDescription>
        </SheetHeader>
        <Separator />
        <ScrollArea className="flex-grow my-4">
            <div className="space-y-4 pr-4">
                <div className="flex items-start gap-3">
                    <div className="bg-muted rounded-full h-8 w-8 flex-shrink-0"></div>
                    <div className="bg-muted p-3 rounded-lg max-w-xs">
                        <p className="text-sm">Welcome to Rare Diamonds! How can I assist you today?</p>
                    </div>
                </div>
                 <div className="flex items-start gap-3 justify-end">
                    <div className="bg-primary text-primary-foreground p-3 rounded-lg max-w-xs">
                        <p className="text-sm">I have a question about a specific diamond.</p>
                    </div>
                     <div className="bg-primary text-primary-foreground rounded-full h-8 w-8 flex-shrink-0"></div>
                </div>
            </div>
        </ScrollArea>
        <SheetFooter>
          <form className="w-full flex items-center gap-2" onSubmit={(e) => e.preventDefault()}>
            <Input placeholder="Type your message..." />
            <Button type="submit" size="icon">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
