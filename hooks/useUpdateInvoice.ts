"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateInvoice } from "@/services/invoice.service";
import toast from "react-hot-toast";

export function useUpdateInvoice() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: any;
    }) => updateInvoice(id, data),

    onSuccess: () => {
      toast.success("Invoice updated successfully!");

      queryClient.invalidateQueries({
        queryKey: ["invoices"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update invoice."
      );
    },
  });
}