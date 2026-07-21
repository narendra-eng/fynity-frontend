"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updatePayment } from "@/services/payment.service";
import toast from "react-hot-toast";

export function useUpdatePayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: any;
    }) => updatePayment(id, data),

    onSuccess: () => {
      toast.success("Payment updated successfully!");

      queryClient.invalidateQueries({
        queryKey: ["payments"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update payment."
      );
    },
  });
}