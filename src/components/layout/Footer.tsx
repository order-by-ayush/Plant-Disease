"use client";

import { Logo } from "@/components/icons/Logo";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Link href="/">
            <Logo />
          </Link>
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built for a healthier harvest.
          </p>
        </div>
        <p className="text-center text-sm text-muted-foreground md:text-left">
          © {year} AyuVan. All rights reserved.
        </p>
      </div>
    </footer>
  );
}