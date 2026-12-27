import { baseApi } from './baseApi';
import {
  ApiSubmissionResponse,
  CareerApplicationPayload,
  ContactSubmissionPayload,
  QuoteSubmissionPayload,
} from '../types';
import {
  createCareerApplicationSubmission,
  createContactSubmission,
  createEnquirySubmission,
} from './dashboardService';
import { getFriendlyFirestoreMessage } from '../lib/firebase';

export const contactApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    submitContact: builder.mutation<ApiSubmissionResponse, ContactSubmissionPayload>({
      invalidatesTags: ['Contact'],
      queryFn: async (payload) => {
        try {
          const { refCode } = await createContactSubmission(payload);
          return {
            data: {
              id: refCode,
              status: 'received',
              message:
                'Thank you for reaching out. Your message has been saved and our team will follow up shortly.',
              submittedAt: new Date().toISOString(),
            },
          };
        } catch (error) {
          return {
            error: {
              status: 'CUSTOM_ERROR',
              error: getFriendlyFirestoreMessage(error, 'public'),
            },
          };
        }
      },
    }),
    submitQuote: builder.mutation<ApiSubmissionResponse, QuoteSubmissionPayload>({
      invalidatesTags: ['Contact'],
      queryFn: async (payload) => {
        try {
          const { refCode } = await createEnquirySubmission(payload);
          return {
            data: {
              id: refCode,
              status: 'received',
              message:
                'Thank you for sharing your project details. Your enquiry has been saved for review.',
              submittedAt: new Date().toISOString(),
            },
          };
        } catch (error) {
          return {
            error: {
              status: 'CUSTOM_ERROR',
              error: getFriendlyFirestoreMessage(error, 'public'),
            },
          };
        }
      },
    }),
    submitCareerApplication: builder.mutation<ApiSubmissionResponse, CareerApplicationPayload>({
      invalidatesTags: ['Contact'],
      queryFn: async (payload) => {
        try {
          const { refCode } = await createCareerApplicationSubmission(payload);
          return {
            data: {
              id: refCode,
              status: 'received',
              message:
                'Thank you for applying. Your application has been saved and our hiring team will review it personally.',
              submittedAt: new Date().toISOString(),
            },
          };
        } catch (error) {
          return {
            error: {
              status: 'CUSTOM_ERROR',
              error: getFriendlyFirestoreMessage(error, 'public'),
            },
          };
        }
      },
    }),
  }),
});

export const {
  useSubmitContactMutation,
  useSubmitQuoteMutation,
  useSubmitCareerApplicationMutation,
} = contactApi;
