import { api } from '@/__generated__/graphql';
import { createSelector } from '@reduxjs/toolkit';

export const selectMyReferral = createSelector(
  api.endpoints.MyReferral.select(),
  result => ({
    data: result.data?.myReferral,
    loading: result.isLoading,
    isError: result.isError,
    error: result.error,
  }),
);
