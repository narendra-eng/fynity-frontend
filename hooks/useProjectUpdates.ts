"use client";

import { useQuery } from "@tanstack/react-query";
import { getProjectUpdates } from "@/services/projectUpdate.service";

export function useProjectUpdates() {
  return useQuery({
    queryKey: ["project-updates"],
    queryFn: getProjectUpdates,
  });
}