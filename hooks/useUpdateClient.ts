"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateClient } from "@/services/client.service";
import toast from "react-hot-toast";

export function useUpdateClient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: any;
    }) => updateClient(id, data),

    onSuccess: () => {
      toast.success("Client updated successfully!");

      queryClient.invalidateQueries({
        queryKey: ["clients"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update client."
      );
    },
  });
}