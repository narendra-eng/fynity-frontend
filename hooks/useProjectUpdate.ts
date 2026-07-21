"use client";

import { useQuery } from "@tanstack/react-query";
import { getProjectUpdateById } from "@/services/projectUpdate.service";

export function useProjectUpdate(id: string) {
  return useQuery({
    queryKey: ["project-update", id],
    queryFn: () => getProjectUpdateById(id),
    enabled: !!id,
  });
}