import { createApi } from '@reduxjs/toolkit/query/react';
import createBaseQuery from './baseService';

const baseQuery = createBaseQuery('https://your-api-base-url.com');

//REST Examples
export const service1Api = createApi({
  reducerPath: 'service1Api',
  baseQuery,
  endpoints: (builder) => ({
    //READ
    get: builder.query({
      query: () => 'service1',
    }),
    //CREATE
    create: builder.mutation({
      query: (newDocument) => ({
        url: 'service1',
        method: 'POST',
        body: newDocument,
      }),
    }),
    //UPDATE
    update: builder.mutation({
      query: (document) => ({
        url: `service1/${document.id}`,
        method: 'PUT',
        body: document,
      }),
    }),
    //DELETE
    delete: builder.mutation({
      query: (documentId) => ({
        url: `service1/${documentId}`,
        method: 'DELETE',
      }),
    }),
  }),
});

export const { useGetQuery, useCreateMutation, useUpdateMutation, useDeleteMutation } = service1Api;