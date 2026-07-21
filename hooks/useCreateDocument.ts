"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { uploadDocument } from "@/services/document.service";
import toast from "react-hot-toast";

export function useCreateDocument() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: uploadDocument,

    onSuccess: () => {
      toast.success("Document uploaded successfully!");

      queryClient.invalidateQueries({
        queryKey: ["documents"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Upload failed."
      );
    },
  });
}