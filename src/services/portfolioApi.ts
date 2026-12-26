import { baseApi } from './baseApi';
import { getProjectBySlug, getProjectsByCategory } from '../data';
import { ProjectCategory, ProjectItem } from '../types';

export const portfolioApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProjects: builder.query<ProjectItem[], ProjectCategory | undefined>({
      providesTags: ['Portfolio'],
      queryFn: (category) => ({ data: getProjectsByCategory(category) }),
    }),
    getProjectBySlug: builder.query<ProjectItem | undefined, string>({
      providesTags: (_res, _err, slug) => [{ type: 'Portfolio', id: slug }],
      queryFn: (slug) => ({ data: getProjectBySlug(slug) }),
    }),
  }),
});

export const { useGetProjectsQuery, useGetProjectBySlugQuery } = portfolioApi;
