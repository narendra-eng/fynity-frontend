"use client";

import { useQuery } from "@tanstack/react-query";
import { getWorkshops } from "@/services/workshop.service";

export function useWorkshops() {
  return useQuery({
    queryKey: ["workshops"],
    queryFn: getWorkshops,
  });
}