"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCompanySettings } from "@/services/companySettings.service";
import toast from "react-hot-toast";

export function useCreateCompanySettings() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCompanySettings,

    onSuccess: () => {
      toast.success("Company Settings created successfully!");

      queryClient.invalidateQueries({
        queryKey: ["company-settings"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
        "Failed to create company settings."
      );
    },
  });
}