"use client";

import React, { useEffect, useMemo, useState } from "react";
import AddItemForm from "@/components/AddItemForm";
import ItemTable from "@/components/ItemTable";
import Pagination from "@/components/Pagination";
import { useInventoryStore } from "../store/useInventoryStore";
import { Item } from "../types/inventory";
import { BarsArrowDownIcon, BarsArrowUpIcon } from "@heroicons/react/24/outline";

export default function Page() {
  const items = useInventoryStore((s) => s.items);
  const load = useInventoryStore((s) => s.load);

  const [query, setQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<"name" | "stock" | "updated">("name");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState<number>(1);
  const pageSize = 5;

  // Load from localStorage on mount
  useEffect(() => {
    const raw = localStorage.getItem("inventory_data_v2");
    if (raw) {
      try {
        const parsed: Item[] = JSON.parse(raw);
        load(parsed);
      } catch {
        console.error("Invalid inventory JSON");
      }
    }
  }, [load]);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem("inventory_data_v2", JSON.stringify(items));
  }, [items]);

  // Filtering + Sorting
  const filtered = useMemo<Item[]>(() => {
    let arr = items.filter((it) =>
      it.name.toLowerCase().includes(query.toLowerCase())
    );

    arr = [...arr].sort((a, b) => {
      let comp = 0;
      if (sortBy === "name") comp = a.name.localeCompare(b.name);
      if (sortBy === "stock") comp = a.stock - b.stock;
      if (sortBy === "updated")
        comp =
          new Date(a.lastUpdated).getTime() -
          new Date(b.lastUpdated).getTime();

      return sortDir === "asc" ? comp : -comp;
    });

    return arr;
  }, [items, query, sortBy, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-5xl mx-auto bg-white shadow rounded p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Dashboard Inventaris</h1>
        </div>

        {/* Search + Sort */}
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
          <AddItemForm />

          <div className="flex gap-2 items-center w-full md:w-auto">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari"
              className="px-3 py-2 border rounded w-full"
            />

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "name" | "stock" | "updated")
              }
              className="px-2 py-2.5 border rounded"
            >
              <option value="name">Nama</option>
              <option value="stock">Stok</option>
              <option value="updated">Terakhir diubah</option>
            </select>

            <button
              onClick={() => setSortDir((d) => (d === "asc" ? "desc" : "asc"))}
              className="px-2 py-2 border rounded"
            >
              {sortDir === "asc" ? <BarsArrowUpIcon width={20} /> : <BarsArrowDownIcon width={20} />}
            </button>
          </div>
        </div>

        {/* Table */}
        <ItemTable items={paginated} />

        {/* Pagination */}
        <Pagination
          page={page}
          totalPages={totalPages}
          onChange={(p) => setPage(Math.min(Math.max(1, p), totalPages))}
        />
      </div>
    </div>
  );
}
