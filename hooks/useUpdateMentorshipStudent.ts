"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateMentorshipStudent } from "@/services/mentorshipStudent.service";
import toast from "react-hot-toast";

export function useUpdateMentorshipStudent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: any;
    }) => updateMentorshipStudent(id, data),

    onSuccess: () => {
      toast.success("Mentorship Student updated successfully!");

      queryClient.invalidateQueries({
        queryKey: ["mentorship-students"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update mentorship student."
      );
    },
  });
}