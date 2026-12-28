import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import plansService from "../services/plansService";

export const usePlans = (params = {}) => {
  return useQuery({
    queryKey: ["admin", "plans", params],
    queryFn: () => plansService.getAllPlans(params),
    staleTime: 5 * 60 * 1000,
  });
};

export const usePlanDetails = (id) => {
  return useQuery({
    queryKey: ["admin", "plans", "details", id],
    queryFn: () => plansService.getPlanById(id),
    enabled: Boolean(id),
  });
};

export const useCreatePlan = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: plansService.createPlan,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin", "plans"],
      });
    },
  });
};

export const useUpdatePlan = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: plansService.updatePlan,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin", "plans"],
      });
    },
  });
};

export const useDeletePlan = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: plansService.deletePlan,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin", "plans"],
      });
    },
  });
};

export const useRazorpayPlans = () => {
  return useQuery({
    queryKey: ["admin", "razorpay-plans"],
    queryFn: plansService.getRazorpayPlans,
    staleTime: 5 * 60 * 1000,
  });
};