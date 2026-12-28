import { useQuery } from "@tanstack/react-query";
import subscriptionService from "../services/subscriptionService";

export const useSubscriptions = (params = {}) => {
  return useQuery({
    queryKey: ["admin", "subscriptions", params],
    queryFn: () => subscriptionService.getAllSubscriptions(params),
  });
};

export const useSubscriptionDetails = (subscriptionId) => {

  console.log("subcription id in hooks", subscriptionId)
  return useQuery({
    queryKey: ["admin", "subscriptions", "details", subscriptionId],
    queryFn: () =>
      subscriptionService.getSubscriptionDetails(subscriptionId),
    enabled: Boolean(subscriptionId),
  });
};