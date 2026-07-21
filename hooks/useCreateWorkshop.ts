"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createWorkshop } from "@/services/workshop.service";
import toast from "react-hot-toast";

export function useCreateWorkshop() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createWorkshop,

    onSuccess: () => {
      toast.success("Workshop created successfully!");

      queryClient.invalidateQueries({
        queryKey: ["workshops"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to create workshop."
      );
    },
  });
}