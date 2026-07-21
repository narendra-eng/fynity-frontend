"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCollegePartner } from "@/services/collegePartner.service";
import toast from "react-hot-toast";

export function useCreateCollegePartner() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCollegePartner,

    onSuccess: () => {
      toast.success("College Partner created successfully!");

      queryClient.invalidateQueries({
        queryKey: ["college-partners"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
        "Failed to create partner."
      );
    },
  });
}