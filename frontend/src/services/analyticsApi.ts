import { apiSlice } from './apiSlice'

export const analyticsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getPersonalAnalytics: builder.query({
      query: () => '/analytics/learner/me',
    }),
    getComplianceStatus: builder.query({
      query: () => '/compliance/my-compliance',
    }),
  }),
})

export const { useGetPersonalAnalyticsQuery, useGetComplianceStatusQuery } = analyticsApi
