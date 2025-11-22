import { ChevronDoubleLeftIcon, ChevronDoubleRightIcon } from "@heroicons/react/24/outline";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import React from "react";

interface Props {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export default function Pagination({ page, totalPages, onChange }: Props) {
  return (
    <div className="mt-4 flex items-center justify-between">
      <div className="text-sm text-gray-600">
        Halaman {page} dari {totalPages}
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onChange(1)}
          disabled={page === 1}
          className="px-2 py-1 border rounded disabled:opacity-50"
        >
          <ChevronDoubleLeftIcon width={18} />
        </button>

        <button
          onClick={() => onChange(page - 1)}
          disabled={page === 1}
          className="px-2 py-1 border rounded disabled:opacity-50"
        >
          <ChevronLeftIcon width={18} />
        </button>

        <div className="px-3">{page} / {totalPages}</div>

        <button
          onClick={() => onChange(page + 1)}
          disabled={page === totalPages}
          className="px-2 py-1 border rounded disabled:opacity-50"
        >
          <ChevronRightIcon width={18} />
        </button>

        <button
          onClick={() => onChange(totalPages)}
          disabled={page === totalPages}
          className="px-2 py-1 border rounded disabled:opacity-50"
        >
          <ChevronDoubleRightIcon width={18} />
        </button>
      </div>
    </div>
  );
}
