"use client";

import { useQuery } from "@tanstack/react-query";
import { getCompanySettings } from "@/services/companySettings.service";

export function useCompanySettings() {
  return useQuery({
    queryKey: ["company-settings"],
    queryFn: getCompanySettings,
    retry: false,
  });
}