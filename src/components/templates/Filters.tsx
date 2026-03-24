"use client";

import { useState, useCallback } from "react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Search, X } from "lucide-react";

interface TemplateFiltersProps {
  templates: any[];
  onFiltersChange: (filters: {
    search: string;
    category: string;
    tags: string[];
  }) => void;
}

export function TemplateFilters({
  templates,
  onFiltersChange,
}: TemplateFiltersProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  // Get unique categories and tags
  const categories = Array.from(new Set(templates.map((t) => t.category)));
  const allTags = Array.from(new Set(templates.flatMap((t) => t.tags)));

  const handleSearchChange = (value: string) => {
    setSearch(value);
    onFiltersChange({
      search: value,
      category,
      tags: selectedTags,
    });
  };

  const handleCategoryChange = (value: string) => {
    setCategory(value);
    onFiltersChange({
      search,
      category: value,
      tags: selectedTags,
    });
  };

  const handleTagToggle = useCallback(
    (tag: string) => {
      const updated = selectedTags.includes(tag)
        ? selectedTags.filter((t) => t !== tag)
        : [...selectedTags, tag];
      setSelectedTags(updated);
      onFiltersChange({
        search,
        category,
        tags: updated,
      });
    },
    [search, category, selectedTags, onFiltersChange]
  );

  const handleReset = () => {
    setSearch("");
    setCategory("");
    setSelectedTags([]);
    onFiltersChange({
      search: "",
      category: "",
      tags: [],
    });
  };

  return (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <label className="text-base font-semibold mb-2 block">Search</label>
        <div className="relative">
          <Input
            type="text"
            placeholder="Search templates, authors…"
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-10"
          />
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        </div>
      </div>

      {/* Category */}
      <div>
        <label className="text-base font-semibold mb-2 block">Category</label>
        <Select
          value={category}
          onChange={(e) => handleCategoryChange(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </Select>
      </div>

      {/* Tags */}
      <div>
        <label className="text-base font-semibold mb-2 block">Tags</label>
        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <Badge
              key={tag}
              variant={selectedTags.includes(tag) ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => handleTagToggle(tag)}
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      {/* Reset Button */}
      {(search || category || selectedTags.length > 0) && (
        <Button variant="outline" onClick={handleReset} className="w-full">
          <X className="h-4 w-4 mr-2" />
          Clear Filters
        </Button>
      )}
    </div>
  );
}

