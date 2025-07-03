'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Package, ListOrdered, Building } from 'lucide-react';

const supplierNavLinks = [
  { href: '/supplier/inventory', label: 'Inventory', icon: Package },
  { href: '/supplier/orders', label: 'Orders', icon: ListOrdered },
];

export default function SupplierLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-64">
          <div className="sticky top-24">
            <h2 className="text-lg font-headline font-semibold mb-4 flex items-center gap-2">
              <Building size={20} />
              Supplier Portal
            </h2>
            <nav className="flex flex-col space-y-2">
              {supplierNavLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
                      isActive && 'bg-muted text-primary font-semibold'
                    )}
                  >
                    <link.icon className="h-4 w-4" />
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </aside>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
