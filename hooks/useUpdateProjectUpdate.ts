"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProjectUpdate } from "@/services/projectUpdate.service";
import toast from "react-hot-toast";

export function useUpdateProjectUpdate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: any;
    }) => updateProjectUpdate(id, data),

    onSuccess: () => {
      toast.success("Project Update updated successfully!");

      queryClient.invalidateQueries({
        queryKey: ["project-updates"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
        "Failed to update project update."
      );
    },
  });
}