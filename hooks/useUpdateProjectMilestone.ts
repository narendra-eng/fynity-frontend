"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProjectMilestone } from "@/services/projectMilestone.service";
import toast from "react-hot-toast";

export function useUpdateProjectMilestone() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: any;
    }) => updateProjectMilestone(id, data),

    onSuccess: () => {
      toast.success("Project Milestone updated successfully!");

      queryClient.invalidateQueries({
        queryKey: ["project-milestones"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update project milestone."
      );
    },
  });
}