"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCollegePartner } from "@/services/collegePartner.service";
import toast from "react-hot-toast";

export function useDeleteCollegePartner() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCollegePartner,

    onSuccess: () => {
      toast.success("College Partner deleted successfully!");

      queryClient.invalidateQueries({
        queryKey: ["college-partners"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to delete partner."
      );
    },
  });
}