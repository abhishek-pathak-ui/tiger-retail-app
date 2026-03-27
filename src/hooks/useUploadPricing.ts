export const useUploadPricing = () => {
  const mutation = useMutation(uploadPricingApi);

  return {
    uploadPricing: mutation.mutate,
    isUploading: mutation.isPending,
    error: mutation.error
  };
};