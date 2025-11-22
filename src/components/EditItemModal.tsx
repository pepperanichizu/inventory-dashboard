"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Item } from "../types/inventory";
import { useInventoryStore } from "../store/useInventoryStore";

interface EditItemModalProps {
  open: boolean;
  onClose: () => void;
  item: Item | null;
}

const schema = z.object({
  name: z.string().min(1, "Nama wajib diisi"),
  stock: z
    .number({ error: "Stok harus angka" })
    .min(0, "Stok tidak boleh negatif"),
});

type FormData = z.infer<typeof schema>;

export default function EditItemModal({ open, onClose, item }: EditItemModalProps) {
  const updateItem = useInventoryStore((s) => s.updateItem);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  // Load default values when item changes
  useEffect(() => {
    if (item) {
      reset({ name: item.name, stock: item.stock });
    }
  }, [item, reset]);

  const onSubmit = (data: FormData) => {
    if (!item) return;
    updateItem(item.id, {
      name: data.name,
      stock: data.stock,
      lastUpdated: new Date().toISOString(),
    });
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded shadow-lg w-full max-w-md p-6">
        <h2 className="text-xl font-bold mb-4">Edit Item</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Nama</label>
            <input
              {...register("name")}
              className="w-full border rounded px-3 py-2"
            />
            {errors.name && (
              <p className="text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium">Stok</label>
            <input
              type="number"
              {...register("stock", { valueAsNumber: true })}
              className="w-full border rounded px-3 py-2"
            />
            {errors.stock && (
              <p className="text-sm text-red-500">{errors.stock.message}</p>
            )}
          </div>

          <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded"
            >
              Batal
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
