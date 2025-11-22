import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useInventoryStore } from "../store/useInventoryStore";
import { v4 as uuidv4 } from "uuid";
import { PlusIcon } from "@heroicons/react/24/solid";

const ItemSchema = z.object({
  name: z.string().min(1, "Nama wajib diisi"),
  stock: z
    .number({ error: "Stok harus berupa angka" })
    .int()
    .min(0, "Minimal 0"),
});

type FormValues = z.infer<typeof ItemSchema>;

export default function AddItemForm() {
  const add = useInventoryStore((s) => s.add);

  const form = useForm<FormValues>({
    resolver: zodResolver(ItemSchema),
    defaultValues: {
      name: "",
      stock: 0,
    },
    reValidateMode: "onSubmit",
  });

  function onSubmit(values: FormValues) {
    add({
      id: uuidv4(), // Generate ID using uuid v4
      name: values.name,
      stock: values.stock,
      lastUpdated: new Date().toISOString(),
    });
    form.resetField("name");
    form.resetField("stock");
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex flex-col md:flex-row gap-3 items-start"
    >
      <div className="flex-1">
        <input
          {...form.register("name")}
          className="w-full px-3 py-2 border rounded"
          placeholder="Nama barang"
        />
        {form.formState.errors.name && (
          <p className="text-red-600 text-sm">
            {form.formState.errors.name.message}
          </p>
        )}
      </div>

      <div className="w-36">
        <input
          type="number"
          {...form.register("stock", { valueAsNumber: true })}
          className="w-full px-3 py-2 border rounded"
          placeholder="Stok"
        />
        {form.formState.errors.stock && (
          <p className="text-red-600 text-sm">
            {form.formState.errors.stock.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        <PlusIcon width={16} className="inline mr-1" />
        Tambah
      </button>
    </form>
  );
}
