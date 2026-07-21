"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createProjectUpdate } from "@/services/projectUpdate.service";
import toast from "react-hot-toast";

export function useCreateProjectUpdate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProjectUpdate,

    onSuccess: () => {
      toast.success("Project Update created successfully!");

      queryClient.invalidateQueries({
        queryKey: ["project-updates"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
        "Failed to create project update."
      );
    },
  });
}