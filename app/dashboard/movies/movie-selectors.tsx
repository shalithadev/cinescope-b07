"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import { SearchIcon, SlidersHorizontalIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { getAllStatuses, getAllYears } from "@/lib/utils";

interface MovieSelectorsProps {
  query: string;
}

export default function MovieSelectors({ query }: MovieSelectorsProps) {
  const pathname = usePathname();
  const { replace } = useRouter();

  const [searchQuery, setSearchQuery] = useState(query);
  const statuses = getAllStatuses(); // Assuming this function returns an array of status options
  const statusOptions = ["All", ...statuses]; // Combine "All" with the statuses
  const years = getAllYears(); // Assuming this function returns an array of year options

  // Debounced search handler to avoid excessive URL updates & database queries while typing
  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(query ? `q=${query}` : "");

    if (term && term.trim() !== "") {
      params.set("q", term);
    } else {
      params.delete("q");
    }

    replace(`${pathname}?${params.toString()}`);
    // console.log("Search Query:", term);
  }, 300);

  // Normal method without debounce
  // const handleSearch = (term: string) => {
  //   const params = new URLSearchParams(query ? `q=${query}` : "");

  //   if (term && term.trim() !== "") {
  //     params.set("q", term);
  //   } else {
  //     params.delete("q");
  //   }

  //   replace(`${pathname}?${params.toString()}`);
  //   console.log("Search Query:", term);
  // };

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="flex w-full items-center gap-x-2 md:w-1/2">
        <SearchIcon className="size-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search movies..."
          className="h-9 rounded-md px-3"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            handleSearch(e.target.value);
          }}
        />
      </div>
      <div className="flex items-center gap-x-2">
        <Select>
          <SelectTrigger className="w-45 data-[size=default]:h-9 rounded-md">
            <SelectValue placeholder="Filter by Status" />
          </SelectTrigger>
          <SelectContent className="p-1">
            {statusOptions.map((status) => (
              <SelectItem
                key={status}
                value={status.toLowerCase()}
                className="h-9 capitalize rounded-md px-3 cursor-pointer"
              >
                {status}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger className="w-38 data-[size=default]:h-9 rounded-md px-3">
            <SelectValue placeholder="Filter by Year" />
          </SelectTrigger>
          <SelectContent className="p-1">
            {years.map((year) => (
              <SelectItem
                key={year}
                value={year}
                className="h-9 capitalize rounded-md px-3 cursor-pointer"
              >
                {year}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button variant="outline" size="lg" className="h-9 rounded-md">
          <SlidersHorizontalIcon className="size-4" />
          Filters
        </Button>
      </div>
    </div>
  );
}
