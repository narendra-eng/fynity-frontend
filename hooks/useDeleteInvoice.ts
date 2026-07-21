"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteInvoice } from "@/services/invoice.service";
import toast from "react-hot-toast";

export function useDeleteInvoice() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteInvoice,

    onSuccess: () => {
      toast.success("Invoice deleted successfully!");

      queryClient.invalidateQueries({
        queryKey: ["invoices"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
        "Failed to delete invoice."
      );
    },
  });
}