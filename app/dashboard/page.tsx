"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { TemplateCard } from "@/components/templates/TemplateCard";
import { LogOut, Heart } from "lucide-react";
import { userApi, ApiError } from "@/lib/api";

interface User {
  email: string;
  name: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [savedTemplates, setSavedTemplates] = useState<any[]>([]);

  useEffect(() => {
    const userStr = localStorage.getItem("user");
    const token = localStorage.getItem("token");
    if (!userStr || !token) {
      router.push("/auth/sign-in");
      return;
    }

    const userData = JSON.parse(userStr);
    setUser(userData);

    // fetch saved templates from api
    const fetchSaved = async () => {
      try {
        const response = await userApi.getSaved(token);
        if (response.success) {
          setSavedTemplates(response.data || []);
        } else {
          console.error("Failed to load saved templates", response.error);
        }
      } catch (err) {
        if (err instanceof ApiError) {
          console.error(err.message);
        } else {
          console.error(err);
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchSaved();
  }, [router]);

  const handleLogOut = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    router.push("/");
  };

  if (isLoading) {
    return <div className="py-12 text-center">Loading...</div>;
  }

  if (!user) {
    return null;
  }

  const favoriteTemplates = savedTemplates;

  return (
    <div>
      {/* Header */}
      <div className="py-12 sm:py-16 border-b border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-semibold leading-tight mb-2">
                Welcome back, {user.name}!
              </h1>
              <p className="text-muted-foreground">
                Manage your saved templates and account settings.
              </p>
            </div>
            <Button variant="outline" onClick={handleLogOut}>
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-12 lg:grid-cols-3">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-sm text-muted-foreground">Name</div>
                  <div className="font-semibold">{user.name}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Email</div>
                  <div className="font-semibold break-all">{user.email}</div>
                </div>
                <Button variant="outline" className="w-full">
                  Edit Profile
                </Button>
              </CardContent>
            </Card>

            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-2xl font-bold">{savedTemplates.length}</div>
                  <div className="text-sm text-muted-foreground">
                    Saved Templates
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-bold">0</div>
                  <div className="text-sm text-muted-foreground">
                    Downloads
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <div>
              <h2 className="text-2xl font-semibold leading-tight mb-6 flex items-center gap-2">
                <Heart className="h-6 w-6 text-destructive" />
                Saved Templates ({savedTemplates.length})
              {favoriteTemplates.length === 0 ? (
                <Card>
                  <CardContent className="pt-12 text-center pb-12">
                    <p className="text-muted-foreground mb-4">
                      You haven't saved any templates yet.
                    </p>
                    <Link href="/templates">
                      <Button>Browse Templates</Button>
                    </Link>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2">
                  {favoriteTemplates.map((template) => (
                    <TemplateCard key={template.id} template={template} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
