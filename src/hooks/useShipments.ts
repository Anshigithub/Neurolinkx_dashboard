"use client";

import { api } from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";

export const useShipments = () => {
  return useQuery({
    queryKey: ["shipments"],
    queryFn: async () => {
      const { data } = await api.get("/shipments");
      return data;
    },
  });
};