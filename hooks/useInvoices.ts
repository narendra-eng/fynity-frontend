"use client";

import { useQuery } from "@tanstack/react-query";
import { getInvoices } from "@/services/invoice.service";

export function useInvoices(
  page = 1,
  limit = 10,
  search = "",
  sort = ""
) {
  return useQuery({
    queryKey: ["invoices", page, limit, search, sort],
    queryFn: () => getInvoices(page, limit, search, sort),
  });
}