
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import adminService from "../services/adminService";

export const ADMIN_QUERY_KEY = ["admins"];

export const useAdmins = (params = {}) => {
  return useQuery({
    queryKey: [...ADMIN_QUERY_KEY, params],
    queryFn: () => adminService.getAll(params),
  });
};

export const useAdmin = (id) => {
  return useQuery({
    queryKey: [...ADMIN_QUERY_KEY, id],
    queryFn: () => adminService.getById(id),
    enabled: Boolean(id),
  });
};

export const useCreateAdmin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: adminService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADMIN_QUERY_KEY });
    },
  });
};

export const useUpdateAdmin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }) => adminService.update(id, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ADMIN_QUERY_KEY });
      queryClient.invalidateQueries({
        queryKey: [...ADMIN_QUERY_KEY, variables.id],
      });
    },
  });
};

export const useUpdateAdminStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }) =>
      adminService.updateStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADMIN_QUERY_KEY });
    },
  });
};
