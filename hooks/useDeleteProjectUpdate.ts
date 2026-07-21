"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteProjectUpdate } from "@/services/projectUpdate.service";
import toast from "react-hot-toast";

export function useDeleteProjectUpdate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteProjectUpdate,

    onSuccess: () => {
      toast.success("Project Update deleted successfully!");

      queryClient.invalidateQueries({
        queryKey: ["project-updates"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
        "Failed to delete project update."
      );
    },
  });
}