"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Heart, Download, Share2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/Alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { templatesApi, userApi, ApiError } from "@/lib/api";
import { cn } from "@/lib/utils";
import { getItem, setItem } from "@/lib/storage";

const downloadCountFormatter = new Intl.NumberFormat("en-US");

export default function TemplateDetailPage() {
  const params = useParams();
  const templateId = params.id as string;
  
  const [template, setTemplate] = useState<any | null>(null);
  const [allTemplates, setAllTemplates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [isFavorited, setIsFavorited] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Fetch templates from API
  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await templatesApi.getById(templateId);
        if (response.success) {
          setTemplate(response.data);
        } else {
          setError(response.error || "Failed to load template");
        }
      } catch (err) {
        if (err instanceof ApiError) {
          setError(err.message);
        } else {
          setError("Failed to load template");
        }
        console.error("Error fetching template:", err);
      } finally {
        setLoading(false);
      }
    };

    // Fetch all templates for related items
    const fetchAllTemplates = async () => {
      try {
        const response = await templatesApi.getAll();
        if (response.success) {
          setAllTemplates(response.data || []);
        }
      } catch (err) {
        console.error("Error fetching all templates:", err);
      }
    };

    fetchTemplates();
    fetchAllTemplates();

    // Check if favorited (use API when logged in)
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (token) {
        userApi
          .getSaved(token)
          .then((res) => {
            if (res.success && res.data) {
              setIsFavorited(res.data.some((t: any) => t.id === templateId));
            }
          })
          .catch((err) => {
            console.error("Error fetching saved list:", err);
          });
      } else {
        const favorites = getItem<string[]>("favorites") || [];
        setIsFavorited(favorites.includes(templateId));
      }
    }
  }, [templateId]);

  const handleFavorite = async () => {
    if (typeof window === "undefined") return;
    const token = localStorage.getItem("token");

    if (token) {
      try {
        if (isFavorited) {
          const res = await userApi.unsave(token, templateId);
          if (res.success) setIsFavorited(false);
        } else {
          const res = await userApi.save(token, templateId);
          if (res.success) {
            setIsFavorited(true);
            setSaveSuccess(true);
            setTimeout(() => setSaveSuccess(false), 3000);
          }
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
        const updated = favorites.filter((id) => id !== templateId);
        setItem("favorites", updated);
      } else {
        setItem("favorites", [...favorites, templateId]);
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      }
      setIsFavorited(!isFavorited);
    }
  };

  const relatedTemplates = template
    ? allTemplates
        .filter(
          (t) =>
            t.category === template.category &&
            t.id !== template.id
        )
        .slice(0, 3)
    : [];

  if (loading) {
    return (
      <div className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Skeleton className="h-10 w-40 mb-12" />
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <Skeleton className="h-96 sm:h-[500px]" />
              <Skeleton className="h-40" />
            </div>
            <div>
              <Skeleton className="h-96" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !template) {
    return (
      <div className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl font-semibold mb-4">Template not found</h1>
          <p className="text-muted-foreground mb-6">{error}</p>
          <Link href="/templates">
            <Button>Back to browse</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="py-8 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/templates" className="mb-6 flex items-center gap-2 text-primary hover:underline w-fit">
            <ArrowLeft className="h-4 w-4" />
            Back to templates
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Image & Info */}
            <div className="lg:col-span-2">
              {/* Image */}
              <div className="relative h-96 sm:h-[500px] bg-muted rounded-lg overflow-hidden mb-8">
                <Image
                  src={template.thumbnail}
                  alt={template.title}
                  fill
                  className="object-cover"
                  unoptimized
                />
                <Badge className="absolute top-4 left-4" variant="default">
                  {template.isFree ? "Free" : `$${template.price}`}
                </Badge>
              </div>

              {/* Details */}
              <div className="space-y-6">
                <div>
                  <Badge className="mb-4">{template.category}</Badge>
                  <h1 className="text-3xl sm:text-4xl font-semibold leading-tight mb-2">
                    {template.title}
                  </h1>
                  <p className="text-lg text-muted-foreground">
                    by {template.author}
                  </p>
                </div>

                <p className="text-base leading-relaxed text-foreground">
                  {template.description}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="pt-4">
                      <div className="text-2xl font-semibold mb-1">
                        {downloadCountFormatter.format(template.downloads)}
                      </div>
                      <p className="text-sm text-muted-foreground">Downloads</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-4">
                      <div className="text-2xl font-semibold mb-1">
                        ⭐ {template.rating}
                      </div>
                      <p className="text-sm text-muted-foreground">Rating</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-4">
                      <div className="text-2xl font-semibold mb-1">
                        {template.tags.length}
                      </div>
                      <p className="text-sm text-muted-foreground">Tags</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Tags */}
                <div>
                  <div className="font-semibold mb-3">Tags</div>
                  <div className="flex flex-wrap gap-2">
                    {template.tags.map((tag: string) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-20">
                <CardHeader>
                  <CardTitle className="text-2xl">
                    {template.isFree ? "Free" : `$${template.price}`}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {saveSuccess && (
                    <Alert variant="success">
                      <AlertTitle>Saved!</AlertTitle>
                      <AlertDescription>
                        Template added to your favorites
                      </AlertDescription>
                    </Alert>
                  )}

                  <Button className="w-full" size="lg">
                    <Download className="h-4 w-4 mr-2" />
                    {template.isFree ? "Download" : "Purchase"}
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={handleFavorite}
                  >
                    <Heart
                      className={cn(
                        "h-4 w-4 mr-2",
                        isFavorited && "fill-current"
                      )}
                    />
                    {isFavorited ? "Saved" : "Save Template"}
                  </Button>

                  <Button variant="ghost" className="w-full">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>

                  <div className="border-t border-border pt-4 text-sm text-muted-foreground space-y-2">
                    <div>✓ Fully customizable</div>
                    <div>✓ No plugins required</div>
                    <div>✓ 4K ready</div>
                    <div>✓ Lifetime access</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Related Templates */}
          {relatedTemplates.length > 0 && (
            <div className="mt-20 pt-12 border-t border-border">
              <h2 className="text-2xl font-semibold mb-8">
                More from {template.category}
              </h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {relatedTemplates.map((t) => (
                  <Link key={t.id} href={`/templates/${t.id}`}>
                    <Card className="h-full hover:border-primary transition-colors cursor-pointer">
                      <div className="relative h-40 bg-muted">
                        <Image
                          src={t.thumbnail}
                          alt={t.title}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                      <CardContent className="pt-4">
                        <h3 className="font-semibold line-clamp-2 mb-2">
                          {t.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {t.isFree ? "Free" : `$${t.price}`}
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
