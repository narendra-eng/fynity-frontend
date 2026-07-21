"use client";

import { useQuery } from "@tanstack/react-query";
import { getCollegePartnerById } from "@/services/collegePartner.service";

export function useCollegePartner(id: string) {
  return useQuery({
    queryKey: ["college-partner", id],
    queryFn: () => getCollegePartnerById(id),
    enabled: !!id,
  });
}