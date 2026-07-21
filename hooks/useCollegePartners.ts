"use client";

import { useQuery } from "@tanstack/react-query";
import { getCollegePartners } from "@/services/collegePartner.service";

export function useCollegePartners() {
  return useQuery({
    queryKey: ["college-partners"],
    queryFn: getCollegePartners,
  });
}