"use client";

import { Button } from "@/components/ui/button";
import { deleteProductAction } from "@/app/actions";
import { Trash2 } from "lucide-react";
import { useTransition } from "react";

export function DeleteProductButton({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (confirm("Yakin ingin menghapus produk ini?")) {
      startTransition(async () => {
        await deleteProductAction(id);
      });
    }
  };

  return (
    <Button
      variant="destructive"
      size="sm"
      onClick={handleDelete}
      disabled={isPending}
      className="h-8 w-8 p-0"
    >
      <Trash2 className="h-4 w-4" />
      <span className="sr-only">Hapus</span>
    </Button>
  );
}
