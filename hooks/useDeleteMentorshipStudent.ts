"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteMentorshipStudent } from "@/services/mentorshipStudent.service";
import toast from "react-hot-toast";

export function useDeleteMentorshipStudent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteMentorshipStudent,

    onSuccess: () => {
      toast.success("Mentorship Student deleted successfully!");

      queryClient.invalidateQueries({
        queryKey: ["mentorship-students"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to delete mentorship student."
      );
    },
  });
}