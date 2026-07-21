"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createClient } from "@/services/client.service";
import toast from "react-hot-toast";

export function useCreateClient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createClient,

    onSuccess: () => {
      toast.success("Client created successfully!");

      queryClient.invalidateQueries({
        queryKey: ["clients"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
        "Failed to create client."
      );
    },
  });
}