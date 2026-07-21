"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteDocument } from "@/services/document.service";
import toast from "react-hot-toast";

export function useDeleteDocument() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteDocument,

    onSuccess: () => {
      toast.success("Document deleted successfully!");

      queryClient.invalidateQueries({
        queryKey: ["documents"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
        "Failed to delete document."
      );
    },
  });
}