"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Search } from "lucide-react";
import { ThemeToggle } from "@/components/shared/ThemeToggle";

export function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/templates?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-border/60 bg-background/92 backdrop-blur supports-backdrop-filter:bg-background/70">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3 px-5 py-2.5 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="grid h-7.5 w-7.5 place-items-center rounded-lg bg-primary text-primary-foreground text-[10px] font-bold">
            PR
          </span>
          <span className="text-[28px] font-semibold leading-none tracking-[-0.02em] text-foreground sm:text-xl">
            ProTemplates
          </span>
        </Link>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="hidden flex-1 md:flex md:justify-center">
          <div className="relative w-full max-w-[430px]">
            <Input
              type="text"
              placeholder="Search templates, authors, categories…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-10 rounded-lg border-border/45 bg-card/65 pl-10 pr-9 text-sm shadow-[0_1px_1px_rgba(16,24,40,0.03)]"
            />
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <Search className="h-4 w-4" />
            </button>
          </div>
        </form>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle />

          {/* Auth Buttons */}
          <Link href="/auth/sign-in">
            <Button variant="ghost" size="sm" className="font-semibold">
              Login
            </Button>
          </Link>
          <Link href="/auth/sign-up">
            <Button variant="default" size="sm" className="h-10 rounded-lg px-3.5">
              Sign Up
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
