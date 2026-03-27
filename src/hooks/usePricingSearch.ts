export const usePricingSearch = (filters) => {
  return useQuery({
    queryKey: ['pricing', filters],
    queryFn: () => fetchPricing(filters),
  });
};