"use client";

import { useQuery } from "@tanstack/react-query";
import { getWorkshopById } from "@/services/workshop.service";

export function useWorkshop(id: string) {
  return useQuery({
    queryKey: ["workshop", id],
    queryFn: () => getWorkshopById(id),
    enabled: !!id,
  });
}