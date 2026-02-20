import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Complaint, Plantation, RainwaterHarvesting, SolarScheme, UserProfile, UserRole } from '../backend';

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

export function useGetCallerUserRole() {
  const { actor, isFetching } = useActor();

  return useQuery<UserRole>({
    queryKey: ['callerUserRole'],
    queryFn: async () => {
      if (!actor) return 'guest' as UserRole;
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitComplaint() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (description: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.submitComplaint(description);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['complaints'] });
    },
  });
}

export function useGetComplaints() {
  const { actor, isFetching } = useActor();

  return useQuery<Complaint[]>({
    queryKey: ['complaints'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getComplaints();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useResolveComplaint() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (complaintId: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.resolveComplaint(complaintId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['complaints'] });
    },
  });
}

export function useSubmitPlantation() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      location,
      numTrees,
      numFruitTrees,
    }: {
      location: string;
      numTrees: number;
      numFruitTrees: number;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.submitPlantation(location, BigInt(numTrees), BigInt(numFruitTrees));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['plantations'] });
    },
  });
}

export function useGetPlantations() {
  const { actor, isFetching } = useActor();

  return useQuery<Plantation[]>({
    queryKey: ['plantations'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPlantations();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useClaimTreeReward() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (plantationId: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.claimTreeReward(plantationId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['plantations'] });
    },
  });
}

export function useSubmitHarvesting() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (description: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.submitHarvesting(description);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['harvestings'] });
    },
  });
}

export function useGetHarvestings() {
  const { actor, isFetching } = useActor();

  return useQuery<RainwaterHarvesting[]>({
    queryKey: ['harvestings'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getHarvestings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useClaimHarvestingReward() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (harvestingId: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.claimHarvestingReward(harvestingId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['harvestings'] });
    },
  });
}

export function useSubmitSolar() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (description: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.submitSolar(description);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['solarSchemes'] });
    },
  });
}

export function useGetSolarSchemes() {
  const { actor, isFetching } = useActor();

  return useQuery<SolarScheme[]>({
    queryKey: ['solarSchemes'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSolarSchemes();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useClaimSolarReward() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (solarId: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.claimSolarReward(solarId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['solarSchemes'] });
    },
  });
}
