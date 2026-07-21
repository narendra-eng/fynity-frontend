"use client";

import { useQuery } from "@tanstack/react-query";
import { getClients } from "@/services/client.service";

export function useClients(
  page = 1,
  limit = 10,
  search = "",
  sort = ""
) {
  return useQuery({
    queryKey: ["clients", page, limit, search, sort],
    queryFn: () => getClients(page, limit, search, sort),
  });
}