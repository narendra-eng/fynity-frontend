"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deletePayment } from "@/services/payment.service";
import toast from "react-hot-toast";

export function useDeletePayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deletePayment,

    onSuccess: () => {
      toast.success("Payment deleted successfully!");

      queryClient.invalidateQueries({
        queryKey: ["payments"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to delete payment."
      );
    },
  });
}