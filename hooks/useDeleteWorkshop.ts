"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteWorkshop } from "@/services/workshop.service";
import toast from "react-hot-toast";

export function useDeleteWorkshop() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteWorkshop,

    onSuccess: () => {
      toast.success("Workshop deleted successfully!");

      queryClient.invalidateQueries({
        queryKey: ["workshops"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to delete workshop."
      );
    },
  });
}