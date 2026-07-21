"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteProjectMilestone } from "@/services/projectMilestone.service";
import toast from "react-hot-toast";

export function useDeleteProjectMilestone() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteProjectMilestone,

    onSuccess: () => {
      toast.success("Project Milestone deleted successfully!");

      queryClient.invalidateQueries({
        queryKey: ["project-milestones"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to delete project milestone."
      );
    },
  });
}