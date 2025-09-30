import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { BaseQueryApi, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { RootState } from '../store';


type ExtraOptions = Record<string, unknown>;

const createBaseQuery =
  (baseUrl: string) =>
  async (args: string | FetchArgs, api: BaseQueryApi, extraOptions: ExtraOptions) => {
    const dynamicBaseFetch = fetchBaseQuery({
      baseUrl,
      credentials: "include", 
      prepareHeaders: (headers, { getState }) => {
         const state = getState() as RootState;
          const token = state.counter.value;
        if (token) {
          headers.set('Authorization', `Bearer ${token}`);
        }
        headers.set('Content-Type', 'application/json');
        return headers;
      },
    });

    try {
      const result = await dynamicBaseFetch(args, api, extraOptions);

      if (result.error) {
        console.error('API error:', result.error);
      }

      return result;
    } catch (error) {
      console.error('Network error:', error);
      return {
        error: {
          status: 'NETWORK_ERROR',
          data: error instanceof Error ? error.message : 'Unknown error',
        } as unknown as FetchBaseQueryError,
      };
    }
  };

export default createBaseQuery;