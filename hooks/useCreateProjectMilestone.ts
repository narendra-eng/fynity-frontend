"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createProjectMilestone } from "@/services/projectMilestone.service";
import toast from "react-hot-toast";

export function useCreateProjectMilestone() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProjectMilestone,

    onSuccess: () => {
      toast.success("Project Milestone created successfully!");

      queryClient.invalidateQueries({
        queryKey: ["project-milestones"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to create project milestone."
      );
    },
  });
}