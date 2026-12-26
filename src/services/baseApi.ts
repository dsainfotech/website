import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';

export const baseApi = createApi({
  reducerPath: 'dsaInfotechApi',
  baseQuery: fakeBaseQuery(),
  tagTypes: ['Services', 'Portfolio', 'Contact'],
  endpoints: () => ({}),
});
