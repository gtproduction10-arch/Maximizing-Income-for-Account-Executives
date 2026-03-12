import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SalesPlaybookStore() {
  const products = [
    { title: "The Modern Sales Playbook", price: "$29", desc: "A practical guide to prospecting, discovery calls, objection handling, and closing deals.", link: "https://gumroad.com/" },
    { title: "100 Cold Email Templates", price: "$19", desc: "Copy‑paste cold emails and follow-up sequences designed to book more meetings.", link: "https://gumroad.com/" },
    { title: "LinkedIn Lead Generation Guide", price: "$39", desc: "Turn your LinkedIn profile into a consistent inbound lead engine.", link: "https://gumroad.com/" },
    { title: "Ultimate Sales Toolkit Bundle", price: "$99", desc: "Includes all guides, templates, and sales scripts in one bundle.", link: "https://gumroad.com/" }
  ];

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">Revenue Playbooks</h1>
          <p className="text-xl text-gray-300"> Practical sales guides, scripts, and templates to help you generate leads and close more deals. </p>
        </header>
        <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <Card key={i} className="bg-gray-900 border-gray-800 rounded-2xl">
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold mb-2">{product.title}</h2>
                <p className="text-gray-400 mb-4">{product.desc}</p>
                <p className="text-3xl font-bold mb-4">{product.price}</p>
                <Button asChild className="w-full">
                  <a href={product.link} target="_blank">Buy Now</a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </section>
        <section className="mt-20 text-center">
          <h2 className="text-3xl font-bold mb-4">Why These Guides?</h2>
          <p className="text-gray-400 max-w-2xl mx-auto"> Most sales content is theory. These playbooks focus on real scripts, real outreach templates, and frameworks you can immediately apply to generate meetings and close deals. </p>
        </section>
        <footer className="mt-20 text-center text-gray-500">
          <p>© {new Date().getFullYear()} Revenue Playbooks</p>
        </footer>
      </div>
    </div>
  );
}