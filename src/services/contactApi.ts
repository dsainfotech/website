import { baseApi } from './baseApi';
import {
  ApiSubmissionResponse,
  CareerApplicationPayload,
  ContactSubmissionPayload,
  QuoteSubmissionPayload,
} from '../types';

export const contactApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    submitContact: builder.mutation<
      ApiSubmissionResponse,
      ContactSubmissionPayload
    >({
      invalidatesTags: ['Contact'],
      query: (payload) => ({
        url: '/api/contacts',
        method: 'POST',
        body: payload,
      }),
    }),
    submitQuote: builder.mutation<ApiSubmissionResponse, QuoteSubmissionPayload>({
      invalidatesTags: ['Contact'],
      query: (payload) => ({
        url: '/api/enquiries',
        method: 'POST',
        body: payload,
      }),
    }),
    submitCareerApplication: builder.mutation<
      ApiSubmissionResponse,
      CareerApplicationPayload
    >({
      invalidatesTags: ['Contact'],
      query: (payload) => ({
        url: '/api/careers/applications',
        method: 'POST',
        body: payload,
      }),
    }),
  }),
});

export const {
  useSubmitContactMutation,
  useSubmitQuoteMutation,
  useSubmitCareerApplicationMutation,
} = contactApi;
