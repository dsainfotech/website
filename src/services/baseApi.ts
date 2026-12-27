import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_BASE_URL, getAuthToken } from '../lib/apiClient';

export const baseApi = createApi({
  reducerPath: 'dsaInfotechApi',
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
    credentials: 'include',
    prepareHeaders: (headers) => {
      headers.set('Accept', 'application/json');
      const token = getAuthToken();
      if (token && !headers.has('Authorization')) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: [
    'Contact',
    'Enquiries',
    'Contacts',
    'CareerApplications',
    'OpenRoles',
    'Admins',
  ],
  endpoints: () => ({}),
});
