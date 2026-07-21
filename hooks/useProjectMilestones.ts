"use client";

import { useQuery } from "@tanstack/react-query";
import { getProjectMilestones } from "@/services/projectMilestone.service";

export function useProjectMilestones() {
  return useQuery({
    queryKey: ["project-milestones"],
    queryFn: getProjectMilestones,
  });
}