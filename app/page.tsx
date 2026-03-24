import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { TemplateCard } from "@/components/templates/TemplateCard";
import { templatesApi } from "@/lib/api";

export default async function Home() {
  let allTemplates: any[] = [];
  try {
    const res = await templatesApi.getAll();
    if (res.success) {
      allTemplates = res.data || [];
    }
  } catch (error) {
    console.error("Failed to load templates on home page:", error);
  }
  const featuredTemplates = allTemplates.slice(0, 6);
  const categories = Array.from(
    new Set(allTemplates.map((t: any) => t.category))
  );
  const topCategories = ["All", ...categories.slice(0, 8)];

  return (
    <div className="bg-background pb-8">
      {/* Hero Section */}
      <section className="border-b border-border/70 bg-muted/28 py-10 sm:py-12">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="mx-auto mb-3 max-w-4xl text-4xl font-semibold leading-tight tracking-[-0.02em] sm:text-5xl">
              Premiere Pro Templates for Creators
            </h1>
            <p className="mx-auto max-w-[700px] text-base text-muted-foreground sm:text-lg">
              Discover professional templates to elevate your video projects.
              Free and premium options available.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-border/70 bg-card/35 py-3.5">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {topCategories.map((category) => {
              const isAll = category === "All";
              const href = isAll
                ? "/templates"
                : `/templates?category=${encodeURIComponent(category)}`;

              return (
                <Link key={category} href={href}>
                  <span
                    className={
                      isAll
                        ? "inline-flex h-8 items-center rounded-lg bg-primary px-3 text-xs font-semibold text-primary-foreground"
                        : "text-sm font-medium text-foreground/75 transition-colors hover:text-foreground"
                    }
                  >
                    {category}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-border/70 bg-card/25 py-3.5">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 sm:px-6 lg:px-8">
          <div className="inline-flex items-center rounded-full border border-border/70 bg-muted/35 p-0.5">
            <Button size="sm" variant="secondary" className="h-8 rounded-full bg-card px-2.5 text-xs shadow-[0_1px_2px_rgba(16,24,40,0.06)]">
              All
            </Button>
            <Button size="sm" variant="ghost" className="h-8 rounded-full px-2.5 text-xs">
              Free
            </Button>
            <Button size="sm" variant="ghost" className="h-8 rounded-full px-2.5 text-xs">
              Paid
            </Button>
          </div>

          <div className="inline-flex items-center rounded-full border border-border/70 bg-muted/35 p-0.5">
            <Button size="sm" variant="secondary" className="h-8 rounded-full bg-card px-2.5 text-xs shadow-[0_1px_2px_rgba(16,24,40,0.06)]">
              Popular
            </Button>
            <Button size="sm" variant="ghost" className="h-8 rounded-full px-2.5 text-xs">
              New
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-muted/18 py-8">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTemplates.map((template) => (
              <TemplateCard key={template.id} template={template} />
            ))}
          </div>
          <div className="mt-6 flex justify-center">
            <Link href="/templates">
              <Button variant="outline" size="default">
                View All Templates
              </Button>
            </Link>
          </div>
          {featuredTemplates.length === 0 && (
            <div className="rounded-xl border border-border/70 bg-card px-6 py-12 text-center text-muted-foreground">
              Templates will appear once the backend API is connected.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
