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
      providesTags: ['Course'],
    }),
    getCourseById: builder.query({
      query: (id) => `/courses/${id}`,
      providesTags: ['Course'],
    }),
    createCourse: builder.mutation({
      query: (courseData) => ({
        url: '/courses/',
        method: 'POST',
        body: courseData,
      }),
      invalidatesTags: ['Course'],
    }),
    updateCourse: builder.mutation({
      query: ({ id, ...courseData }) => ({
        url: `/courses/${id}`,
        method: 'PUT',
        body: courseData,
      }),
      invalidatesTags: ['Course'],
    }),
    deleteCourse: builder.mutation({
      query: (id) => ({
        url: `/courses/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Course'],
    }),
    publishCourse: builder.mutation({
      query: (id) => ({
        url: `/courses/${id}/publish`,
        method: 'POST',
      }),
      invalidatesTags: ['Course'],
    }),
    enrollInCourse: builder.mutation({
      query: (enrollmentData) => ({
        url: '/enrollments/enroll',
        method: 'POST',
        body: enrollmentData,
      }),
      invalidatesTags: ['Enrollment'],
    }),
    getCourseLessons: builder.query({
      query: (courseId) => `/courses/${courseId}/lessons`,
    }),
    updateLessonProgress: builder.mutation({
      query: ({ courseId, lessonId, progress }) => ({
        url: `/courses/${courseId}/lessons/${lessonId}/progress`,
        method: 'POST',
        body: { progress },
      }),
      invalidatesTags: ['User'],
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
