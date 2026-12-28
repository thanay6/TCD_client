
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import skillsService from "../services/skillsService";

export const SKILLS_QUERY_KEY = ["skills"];

export const useSkills = () => {
  return useQuery({
    queryKey: SKILLS_QUERY_KEY,
    queryFn: skillsService.getAll,
  });
};

export const useCreateSkill = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: skillsService.create,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: SKILLS_QUERY_KEY,
      });
    },
  });
};

export const useDeleteSkill = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: skillsService.delete,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: SKILLS_QUERY_KEY,
      });
    },
  });
};
