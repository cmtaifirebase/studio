
import React from 'react';

const features = [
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

export default function B2BFeatures() {
  return (
    <section className="bg-muted/40 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary">
              B2B - Wholesale
            </h2>
            <div className="mt-2 h-1 w-24 bg-primary" />
          </div>
          
          <div className="grid gap-10">
            {features.map((feature, index) => (
              <div key={index}>
                <h3 className="text-xl md:text-2xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-base leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
