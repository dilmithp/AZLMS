import { apiSlice } from './apiSlice'

export const socialApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getSocialFeed: builder.query({
      query: (params) => ({
        url: '/social/feed',
        params,
      }),
      providesTags: ['Post'],
    }),
    createPost: builder.mutation({
      query: (postData) => ({
        url: '/social/posts',
        method: 'POST',
        body: postData,
      }),
      invalidatesTags: ['Post'],
    }),
    likePost: builder.mutation({
      query: (postId) => ({
        url: `/social/posts/${postId}/like`,
        method: 'POST',
      }),
      invalidatesTags: ['Post'],
    }),
  }),
})

export const { useGetSocialFeedQuery, useCreatePostMutation, useLikePostMutation } = socialApi
