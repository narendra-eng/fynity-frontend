"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPayment } from "@/services/payment.service";
import toast from "react-hot-toast";

export function useCreatePayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createPayment,

    onSuccess: () => {
      toast.success("Payment created successfully!");

      queryClient.invalidateQueries({
        queryKey: ["payments"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
        "Failed to create payment."
      );
    },
  });
}