"use client";

import { useQuery } from "@tanstack/react-query";
import { getProjectMilestoneById } from "@/services/projectMilestone.service";

export function useProjectMilestone(id: string) {
  return useQuery({
    queryKey: ["project-milestone", id],
    queryFn: () => getProjectMilestoneById(id),
    enabled: !!id,
  });
}