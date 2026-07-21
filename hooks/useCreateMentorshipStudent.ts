"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createMentorshipStudent } from "@/services/mentorshipStudent.service";
import toast from "react-hot-toast";

export function useCreateMentorshipStudent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createMentorshipStudent,

    onSuccess: () => {
      toast.success("Mentorship Student created successfully!");

      queryClient.invalidateQueries({
        queryKey: ["mentorship-students"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to create mentorship student."
      );
    },
  });
}