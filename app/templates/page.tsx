"use client";

import { useSearchParams } from "next/navigation";
import { useState, useMemo, Suspense, useEffect } from "react";
import { TemplateCard } from "@/components/templates/TemplateCard";
import { templatesApi, ApiError } from "@/lib/api";
import { Skeleton } from "@/components/ui/Skeleton";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

function TemplatesContent() {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState({
    search: searchParams.get("search") || "",
    category: searchParams.get("category") || "",
    pricing: "all" as "all" | "free" | "paid",
    sort: "popular" as "popular" | "new",
  });
  const [templates, setTemplates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch templates on mount
  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await templatesApi.getAll();
        if (response.success) {
          setTemplates(response.data || []);
        } else {
          setError(response.error || "Failed to load templates");
        }
      } catch (err) {
        if (err instanceof ApiError) {
          setError(err.message);
        } else {
          setError("Failed to load templates");
        }
        console.error("Error fetching templates:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTemplates();
  }, []);

  const filteredTemplates = useMemo(() => {
    return templates.filter((template) => {
      const searchLower = filters.search.toLowerCase();
      const matchesSearch =
        !filters.search ||
        template.title.toLowerCase().includes(searchLower) ||
        template.description.toLowerCase().includes(searchLower) ||
        template.author.toLowerCase().includes(searchLower);

      const matchesCategory =
        !filters.category || template.category === filters.category;

      const matchesPricing =
        filters.pricing === "all" ||
        (filters.pricing === "free" ? template.isFree : !template.isFree);

      return matchesSearch && matchesCategory && matchesPricing;
    });
  }, [templates, filters]);

  const categories = useMemo(() => {
    return ["All", ...Array.from(new Set(templates.map((t) => t.category)))];
  }, [templates]);

  const sortedTemplates = useMemo(() => {
    const data = [...filteredTemplates];
    if (filters.sort === "popular") {
      return data.sort((a, b) => b.downloads - a.downloads);
    }
    return data.sort((a, b) => String(b.id).localeCompare(String(a.id)));
  }, [filteredTemplates, filters.sort]);

  return (
    <div>
      <section className="border-b border-border bg-background py-4">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            {categories.map((category) => {
              const isActive =
                (category === "All" && !filters.category) ||
                category === filters.category;

              return (
                <Button
                  key={category}
                  size="sm"
                  variant={isActive ? "default" : "ghost"}
                  className={cn(
                    "rounded-lg",
                    !isActive && "hover:bg-muted/70"
                  )}
                  onClick={() =>
                    setFilters((prev) => ({
                      ...prev,
                      category: category === "All" ? "" : category,
                    }))
                  }
                >
                  {category}
                </Button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background py-4">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 sm:px-6 lg:px-8">
          <div className="inline-flex items-center rounded-xl border border-border bg-muted/40 p-1">
            <Button
              size="sm"
              variant={filters.pricing === "all" ? "secondary" : "ghost"}
              className={cn(
                "rounded-lg",
                filters.pricing === "all" && "bg-background shadow-sm"
              )}
              onClick={() => setFilters((prev) => ({ ...prev, pricing: "all" }))}
            >
              All
            </Button>
            <Button
              size="sm"
              variant={filters.pricing === "free" ? "secondary" : "ghost"}
              className={cn(
                "rounded-lg",
                filters.pricing === "free" && "bg-background shadow-sm"
              )}
              onClick={() => setFilters((prev) => ({ ...prev, pricing: "free" }))}
            >
              Free
            </Button>
            <Button
              size="sm"
              variant={filters.pricing === "paid" ? "secondary" : "ghost"}
              className={cn(
                "rounded-lg",
                filters.pricing === "paid" && "bg-background shadow-sm"
              )}
              onClick={() => setFilters((prev) => ({ ...prev, pricing: "paid" }))}
            >
              Paid
            </Button>
          </div>

          <div className="inline-flex items-center rounded-xl border border-border bg-muted/40 p-1">
            <Button
              size="sm"
              variant={filters.sort === "popular" ? "secondary" : "ghost"}
              className={cn(
                "rounded-lg",
                filters.sort === "popular" && "bg-background shadow-sm"
              )}
              onClick={() => setFilters((prev) => ({ ...prev, sort: "popular" }))}
            >
              Popular
            </Button>
            <Button
              size="sm"
              variant={filters.sort === "new" ? "secondary" : "ghost"}
              className={cn(
                "rounded-lg",
                filters.sort === "new" && "bg-background shadow-sm"
              )}
              onClick={() => setFilters((prev) => ({ ...prev, sort: "new" }))}
            >
              New
            </Button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-5 py-10 sm:px-6 lg:px-8">
        {error ? (
          <div className="rounded-xl border border-destructive bg-destructive/10 p-5 text-center">
            <p className="mb-2 font-semibold text-destructive">Error</p>
            <p className="text-muted-foreground">{error}</p>
          </div>
        ) : loading ? (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-[360px] rounded-xl" />
            ))}
          </div>
        ) : sortedTemplates.length === 0 ? (
          <div className="rounded-xl border border-border bg-card px-6 py-12 text-center">
            <p className="mb-4 text-lg text-muted-foreground">
              No templates found matching your filters
            </p>
            <Button
              variant="outline"
              onClick={() =>
                setFilters((prev) => ({
                  ...prev,
                  category: "",
                  pricing: "all",
                }))
              }
            >
              Clear Filters
            </Button>
          </div>
        ) : (
          <>
            <div className="mb-5 text-sm text-muted-foreground">
              Showing {sortedTemplates.length} of {templates.length} templates
            </div>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-2">
              {sortedTemplates.map((template) => (
                <TemplateCard key={template.id} template={template} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function SkeletonLoader() {
  return (
    <div className="mx-auto max-w-[1240px] px-5 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-[360px] rounded-xl" />
        ))}
      </div>
    </div>
  );
}

export default function TemplatesPage() {
  return (
    <Suspense fallback={<SkeletonLoader />}>
      <TemplatesContent />
    </Suspense>
  );
}
