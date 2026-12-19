import { createAsyncThunk } from "@reduxjs/toolkit";
import type { ItemCardProps, ApiJob } from '../types'

type FetchParams = {
    search?: string;
    city?: string;
    skills?: string;
    page?: number;
};

export const fetchCards = createAsyncThunk<{ jobs: ItemCardProps[], totalPages: number }, FetchParams>(
    'cards/fetchCards',
    async (params, { rejectWithValue }) => {
      const { search, city, skills } = params;
        try {
            const url = new URL('https://kata-jobs.onrender.com/api/jobs');
            if (search) url.searchParams.append('search', search);
            if (city) url.searchParams.append('city', city);
            if (skills) url.searchParams.append('skills', skills);
            if (params.page) url.searchParams.append('page', String(params.page));

        const response = await fetch(url.toString());

        if (!response.ok) {
                throw new Error('Server Error!');
            }
    
            const data = await response.json();
            return {
              jobs: data.jobs.map((job: ApiJob) => ({
            id: job.id,
            title: job.name,
            employer: job.company_name,
            salary: job.salary,
            experience: job.experience,
            space: job.space,
            city: job.city,
            description: job.description,
            aboutCompany: job.about_company,
        })),
        totalPages: data.pagination?.totalPages || 1
      }
      } catch (error) {
        if (error instanceof Error) {
                return rejectWithValue(error.message);
            }
            return rejectWithValue('Неизвестная ошибка');
        }
    }
);