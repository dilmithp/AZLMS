import { apiSlice } from './apiSlice'

export const gamificationApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getMyStats: builder.query({
      query: () => '/gamification/my-stats',
      providesTags: ['User'],
    }),
    getLeaderboard: builder.query({
      query: (params) => ({
        url: '/gamification/leaderboard',
        params,
      }),
      providesTags: ['Badge'],
    }),
    getBadges: builder.query({
      query: () => '/gamification/badges',
      providesTags: ['Badge'],
    }),
  }),
})

export const { useGetMyStatsQuery, useGetLeaderboardQuery, useGetBadgesQuery } = gamificationApi
