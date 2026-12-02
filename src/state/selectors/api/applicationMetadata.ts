import { api } from '@/__generated__/graphql';
import { createSelector } from '@reduxjs/toolkit';

export const selectApplicationMetadata = createSelector(
  api.endpoints.ApplicationMetadata.select(),
  result => ({
    data: result.data?.applicationMetadata,
    loading: result.isLoading,
    isError: result.isError,
    error: result.error,
  }),
);
