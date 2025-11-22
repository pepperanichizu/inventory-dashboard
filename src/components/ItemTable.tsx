"use client";

import { useState } from "react";
import { Item } from "../types/inventory";
import { useInventoryStore } from "../store/useInventoryStore";
import EditItemModal from "./EditItemModal";
import { PencilSquareIcon, TrashIcon } from "@heroicons/react/24/solid";

interface ItemTableProps {
  items: Item[];
}

export default function ItemTable({ items }: ItemTableProps) {
  const remove = useInventoryStore((s) => s.remove);

  const [editing, setEditing] = useState<Item | null>(null);
  const [open, setOpen] = useState(false);

  const startEdit = (item: Item) => {
    setEditing(item);
    setOpen(true);
  };

  return (
    <div className="overflow-x-auto border rounded">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-3">Nama</th>
            <th className="px-4 py-3">Stok</th>
            <th className="px-4 py-3">Terakhir diubah</th>
            <th className="px-4 py-3 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 && (
            <tr>
              <td colSpan={4} className="text-center py-6 text-gray-500">
                Tidak ada data
              </td>
            </tr>
          )}

          {items.map((it) => (
            <tr key={it.id} className="border-t">
              <td className="px-4 py-2">{it.name}</td>
              <td className="px-4 py-2">{it.stock}</td>
              <td className="px-4 py-2 text-gray-500 text-sm">
                {new Date(it.lastUpdated).toLocaleString()}
              </td>
              <td className="px-4 py-2 flex justify-end gap-2">
                <button
                  onClick={() => startEdit(it)}
                  className="px-3 py-1 text-xs bg-yellow-500 text-white rounded"
                >
                  <PencilSquareIcon width={16} />
                </button>
                <button
                  onClick={() => remove(it.id)}
                  className="px-3 py-1 text-xs bg-red-600 text-white rounded"
                >
                  <TrashIcon width={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <EditItemModal
        open={open}
        item={editing}
        onClose={() => setOpen(false)}
      />
    </div>
  );
}
