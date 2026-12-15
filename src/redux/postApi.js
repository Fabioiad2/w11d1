import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const postApi = createApi({
  reducerPath: "postApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://jsonplaceholder.typicode.com/",
  }),
  endpoints: (builder) => ({
    getPost: builder.query({
      query: () => "posts",
    }),
    getPostId: builder.query({
      query: (postID) => `posts/${postID}`,
    }),
  }),
});

export const { useGetPostQuery, useGetPostIdQuery } = postApi;
export default postApi;
