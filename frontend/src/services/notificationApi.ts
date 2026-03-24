import { apiSlice } from './apiSlice'

export const notificationApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getNotifications: builder.query({
      query: () => '/notifications/',
      providesTags: ['User'],
    }),
    markAsRead: builder.mutation({
      query: (id) => ({
        url: `/notifications/${id}/read`,
        method: 'POST',
      }),
      invalidatesTags: ['User'],
    }),
  }),
})

export const { useGetNotificationsQuery, useMarkAsReadMutation } = notificationApi
