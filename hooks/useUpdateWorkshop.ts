"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateWorkshop } from "@/services/workshop.service";
import toast from "react-hot-toast";

export function useUpdateWorkshop() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: any;
    }) => updateWorkshop(id, data),

    onSuccess: () => {
      toast.success("Workshop updated successfully!");

      queryClient.invalidateQueries({
        queryKey: ["workshops"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update workshop."
      );
    },
  });
}