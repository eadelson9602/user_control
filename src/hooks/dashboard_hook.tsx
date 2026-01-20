import { useEffect, useState } from "react";
import { api } from "../api/api";
import type { AxiosResponse } from "../types/axiosResponse.type";
import { toast } from "react-toastify";
import type { Metrics } from "@/types/metrics.type";

export const useDashboardHook = () => {
  const [metrics, setMetrics] = useState<Metrics | null>(null);

  const getMetrics = async () => {
    const response = await api.get<AxiosResponse<Metrics>>('/metrics');

    if (response.status !== 200) {
      toast.error(response.data.message);
    }

    setMetrics(response.data.data as Metrics);
  };

  useEffect(() => {
    const fetchMetrics = async () => {
      await getMetrics();
    };
    fetchMetrics();
  }, []);

  return {
    metrics,
    getMetrics,
  };
};
