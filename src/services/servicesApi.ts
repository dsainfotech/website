import { baseApi } from './baseApi';
import { SERVICES_DATA, getServiceBySlug } from '../data';
import { ServiceItem } from '../types';

export const servicesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getServices: builder.query<ServiceItem[], void>({
      providesTags: ['Services'],
      queryFn: () => ({ data: SERVICES_DATA }),
    }),
    getServiceBySlug: builder.query<ServiceItem | undefined, string>({
      providesTags: (_res, _err, slug) => [{ type: 'Services', id: slug }],
      queryFn: (slug) => ({ data: getServiceBySlug(slug) }),
    }),
  }),
});

export const { useGetServicesQuery, useGetServiceBySlugQuery } = servicesApi;
