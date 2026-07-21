"use client";

import { useQuery } from "@tanstack/react-query";
import { getClientById } from "@/services/client.service";

export function useClient(id: string) {
  return useQuery({
    queryKey: ["client", id],
    queryFn: () => getClientById(id),
    enabled: !!id,
  });
}