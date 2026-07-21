"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateCollegePartner } from "@/services/collegePartner.service";
import toast from "react-hot-toast";

export function useUpdateCollegePartner() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: any;
    }) => updateCollegePartner(id, data),

    onSuccess: () => {
      toast.success("College Partner updated successfully!");

      queryClient.invalidateQueries({
        queryKey: ["college-partners"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update partner."
      );
    },
  });
}