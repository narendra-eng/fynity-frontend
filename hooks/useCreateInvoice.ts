"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createInvoice } from "@/services/invoice.service";
import toast from "react-hot-toast";

export function useCreateInvoice() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createInvoice,

    onSuccess: () => {
      toast.success("Invoice created successfully!");

      queryClient.invalidateQueries({
        queryKey: ["invoices"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
        "Failed to create invoice."
      );
    },
  });
}