"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Download } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardFooter } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Template } from "@/data/templates";
import { cn } from "@/lib/utils";
import { getItem, setItem } from "@/lib/storage";
import { userApi, ApiError } from "@/lib/api";

const downloadCountFormatter = new Intl.NumberFormat("en-US");

interface TemplateCardProps {
  template: Template;
}

export function TemplateCard({ template }: TemplateCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);

  // initialize state from localStorage or optionally props
  useEffect(() => {
    if (typeof window === "undefined") return;
    const favorites = getItem<string[]>("favorites") || [];
    setIsFavorited(favorites.includes(template.id));
  }, [template.id]);

  const handleFavorite = async () => {
    if (typeof window === "undefined") return;
    const token = localStorage.getItem("token");

    if (token) {
      try {
        if (isFavorited) {
          const res = await userApi.unsave(token, template.id);
          if (res.success) setIsFavorited(false);
        } else {
          const res = await userApi.save(token, template.id);
          if (res.success) setIsFavorited(true);
        }
      } catch (err) {
        if (err instanceof ApiError) {
          console.error(err.message);
        } else {
          console.error(err);
        }
      }
    } else {
      const favorites = getItem<string[]>("favorites") || [];
      if (isFavorited) {
        const updated = favorites.filter((id) => id !== template.id);
        setItem("favorites", updated);
      } else {
        setItem("favorites", [...favorites, template.id]);
      }
      setIsFavorited(!isFavorited);
    }
  };

  return (
    <Card className="overflow-hidden rounded-xl border-border/65 bg-card shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-all duration-200 hover:border-primary/25 hover:shadow-[0_4px_12px_rgba(16,24,40,0.06)]">
      {/* Image */}
      <div className="relative h-[180px] bg-muted/70">
        <Image
          src={template.thumbnail}
          alt={template.title}
          fill
          className="object-cover"
          unoptimized
        />
        <Badge className="absolute right-2.5 top-2.5 px-2 py-0.5 text-[10px]" variant="default">
          Popular
        </Badge>
      </div>

      {/* Content */}
      <CardContent className="px-3.5 pb-1.5 pt-3">
        <h3 className="mb-1 line-clamp-2 text-lg font-semibold leading-6 tracking-[-0.01em] sm:text-xl">
          {template.title}
        </h3>
        <p className="mb-2 text-sm text-muted-foreground">
          by {template.author}
        </p>

        {/* Stats */}
        <div className="flex items-end justify-between">
          <div className="text-base font-semibold leading-none text-emerald-600">
            {template.isFree ? "Free" : `$ ${template.price}`}
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Download className="h-3 w-3" />
            {downloadCountFormatter.format(template.downloads)} downloads
          </div>
        </div>
      </CardContent>

      {/* Footer */}
      <CardFooter className="flex gap-2 border-t border-border px-3.5 pb-3 pt-2.5">
        <Link href={`/templates/${template.id}`} className="flex-1">
          <Button variant="outline" className="w-full" size="sm">
            View Details
          </Button>
        </Link>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleFavorite}
          className={cn(
            "px-3",
            isFavorited && "text-destructive"
          )}
        >
          <Heart
            className="h-4 w-4"
            fill={isFavorited ? "currentColor" : "none"}
          />
        </Button>
      </CardFooter>
    </Card>
  );
}
