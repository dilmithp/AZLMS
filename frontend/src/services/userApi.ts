import { apiSlice } from './apiSlice'

export const userApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getMe: builder.query({
      query: () => '/users/me',
      providesTags: ['User'],
    }),
    getUserStats: builder.query({
      query: () => '/gamification/my-stats', // Updated
      providesTags: ['User'],
    }),
    getLeaderboard: builder.query({
      query: () => '/gamification/leaderboard',
    }),
    getBadges: builder.query({
      query: () => '/gamification/badges',
      providesTags: ['Badge'],
    }),
  }),
})

export const { 
  useGetMeQuery, 
  useGetUserStatsQuery, 
  useGetLeaderboardQuery,
  useGetBadgesQuery
} = userApi
