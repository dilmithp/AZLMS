import { apiSlice } from './apiSlice'

export const courseApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getCourses: builder.query({
      query: (params) => ({
        url: '/courses',  // no trailing slash — avoids redirect issues with some proxies
        params,
      }),
      // unwrap paginated or array responses
      transformResponse: (response: any) =>
        Array.isArray(response) ? response : response?.content ?? [],
      providesTags: (result) => 
        result ? [...result.map(({ courseId }: any) => ({ type: 'Course' as const, id: courseId })), { type: 'Course', id: 'LIST' }] : [{ type: 'Course', id: 'LIST' }],
    }),
    getCourseById: builder.query({
      query: (id) => `/courses/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Course', id }],
    }),
    createCourse: builder.mutation({
      query: (courseData) => ({
        url: '/courses/',
        method: 'POST',
        body: courseData,
      }),
      invalidatesTags: [{ type: 'Course', id: 'LIST' }],
    }),
    updateCourse: builder.mutation({
      query: ({ id, ...courseData }) => ({
        url: `/courses/${id}`,
        method: 'PUT',
        body: courseData,
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Course', id }],
    }),
    deleteCourse: builder.mutation({
      query: (id) => ({
        url: `/courses/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (_result, _error, id) => [{ type: 'Course', id }, { type: 'Course', id: 'LIST' }],
    }),
    publishCourse: builder.mutation({
      query: (id) => ({
        url: `/courses/${id}/publish`,
        method: 'POST',
      }),
      invalidatesTags: (_result, _error, id) => [{ type: 'Course', id }],
    }),
    enrollInCourse: builder.mutation({
      query: (enrollmentData) => ({
        url: '/enrollments/enroll',
        method: 'POST',
        body: enrollmentData,
      }),
      invalidatesTags: ['Enrollment', { type: 'Course', id: 'LIST' }],
    }),
    getCourseLessons: builder.query({
      query: (courseId) => `/courses/${courseId}/lessons`,
      providesTags: (_result, _error, courseId) => [{ type: 'Course', id: courseId }],
    }),
    updateLessonProgress: builder.mutation({
      query: ({ courseId, lessonId, progress }) => ({
        url: `/courses/${courseId}/lessons/${lessonId}/progress`,
        method: 'POST',
        body: { progress },
      }),
      async onQueryStarted({ courseId }, { dispatch, queryFulfilled }) {
        // Optimistic update for UI reflection of progress
        const patchResult = dispatch(
          courseApi.util.updateQueryData('getCourseLessons', courseId, () => {
             // Find lesson and mark completed/progress if we had that field
          })
        )
        try {
          await queryFulfilled
        } catch {
          patchResult.undo()
        }
      },
      invalidatesTags: ['User', { type: 'Course', id: 'LIST' }],
    }),
  }),
})

export const {
  useGetCoursesQuery,
  useGetCourseByIdQuery,
  useCreateCourseMutation,
  useUpdateCourseMutation,
  useDeleteCourseMutation,
  usePublishCourseMutation,
  useEnrollInCourseMutation,
  useGetCourseLessonsQuery,
  useUpdateLessonProgressMutation,
} = courseApi
