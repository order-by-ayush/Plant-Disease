"use client";

import Link from "next/link";
import { Github, Instagram, Linkedin, Twitter, ArrowRight, Heart } from "lucide-react";

export function Footer() {
  const socialLinks = [
    { name: "LinkedIn", href: "#", icon: <Linkedin className="h-5 w-5" /> },
    { name: "Instagram", href: "#", icon: <Instagram className="h-5 w-5" /> },
    { name: "Twitter", href: "#", icon: <Twitter className="h-5 w-5" /> },
    { name: "GitHub", href: "#", icon: <Github className="h-5 w-5" /> },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 pt-16 pb-8 md:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* About Section */}
          <div className="space-y-4 md:col-span-2 lg:col-span-1">
            <h3 className="font-headline text-3xl font-extrabold tracking-tight">AYUVAN</h3>
            <p className="text-sm text-primary-foreground/90">
              Experience an intelligent farming platform that seamlessly uses AI to detect plant diseases from leaf images, diagnose health issues early, and recommend effective remedies — all powered by trained datasets for smarter, sustainable agriculture.
            </p>
            <p className="text-xs text-primary-foreground/90">
              © {new Date().getFullYear()} AYUVAN. All rights reserved
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-primary-foreground hover:text-primary-foreground/80">Privacy Policy</Link></li>
              <li><Link href="#" className="text-primary-foreground hover:text-primary-foreground/80">Terms of Service</Link></li>
              <li><Link href="/#contact" className="text-primary-foreground hover:text-primary-foreground/80">Contact</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="font-semibold uppercase tracking-wider text-sm">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-primary-foreground hover:text-primary-foreground/80">Our Story</Link></li>
              <li><Link href="#" className="text-primary-foreground hover:text-primary-foreground/80">Partnership</Link></li>
              <li><Link href="#" className="text-primary-foreground hover:text-primary-foreground/80">Sponsorship</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold uppercase tracking-wider text-sm">Contact</h4>
            <ul className="space-y-2 text-sm text-primary-foreground">
              <li><a href="mailto:aayushxidsu.11am@gmail.com" className="hover:text-primary-foreground/80">aayushxidsu.11am@gmail.com</a></li>
              <li>+91 7894038559</li>
              <li>Nuapada, ODISHA</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-primary-foreground/20 pt-8">
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
                <div className="flex flex-wrap items-center justify-center gap-4 sm:justify-start">
                    {socialLinks.map(link => (
                        <Link href={link.href} key={link.name} className="flex items-center gap-1 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-colors hover:text-primary-foreground/80">
                            {link.name} <ArrowRight className="h-4 w-4"/>
                        </Link>
                    ))}
                </div>
                <div className="flex items-center gap-2 text-sm text-primary-foreground">
                    Made with <Heart className="h-4 w-4 text-red-500 fill-current" /> by aayush_xid_su
                </div>
            </div>
        </div>

        <div className="mt-12 text-center">
            <span className="font-headline text-8xl font-black text-primary-foreground/10 tracking-widest md:text-9xl">
                AYUVAN
            </span>
        </div>
        
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-primary-foreground">
            <Link href="#" className="hover:text-primary-foreground/80">DPA</Link>
            <Link href="#" className="hover:text-primary-foreground/80">T&C</Link>
            <Link href="#" className="hover:text-primary-foreground/80">IMPRINT</Link>
            <Link href="#" className="hover:text-primary-foreground/80">DATA PRIVACY</Link>
        </div>

      </div>
    </footer>
  );
}
