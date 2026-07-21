"use client";

import { useQuery } from "@tanstack/react-query";
import { getPaymentById } from "@/services/payment.service";

export function usePayment(id: string) {
  return useQuery({
    queryKey: ["payment", id],
    queryFn: () => getPaymentById(id),
    enabled: !!id,
  });
}