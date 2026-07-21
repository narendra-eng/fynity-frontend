"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateCompanySettings } from "@/services/companySettings.service";
import toast from "react-hot-toast";

export function useUpdateCompanySettings() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCompanySettings,

    onSuccess: () => {
      toast.success("Company Settings updated successfully!");

      queryClient.invalidateQueries({
        queryKey: ["company-settings"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
        "Failed to update company settings."
      );
    },
  });
}