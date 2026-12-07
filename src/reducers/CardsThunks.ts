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
            city: job.city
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

// export const fetchCards = createAsyncThunk<ItemCardProps[], FetchParams>(
//     'cards/fetchCards',
//     async (params) => {
//       const { search, city, skills } = params;
//         try {
//             const url = new URL('https://kata-jobs.onrender.com/api/jobs');
//             if (search) url.searchParams.append('search', search);
//             if (city && city !== 'Все города') {
//               url.searchParams.append('city', city);
//             }
//             if (skills) url.searchParams.append('skills', skills);
            
//             const response = await fetch(url.toString());
//             if (!response.ok) throw new Error('Server Error!');
            
//             type ApiResponse = {
//               jobs: ApiJob[]
//             }
    
//             const data = await response.json() as ApiResponse;
//             return data.jobs.map(job => ({
//             id: job.id,
//             title: job.name,
//             employer: job.company_name,
//             salary: job.salary,
//             experience: job.experience,
//             space: job.space,
//             city: job.city
//         }));
            
//         } catch (error) {
//             console.warn('Сервер недоступен, используем мок-данные');
            
//             const mockData = { jobs: [
//     {
//       "id": 1,
//       "company_name": "Замкнутый круг",
//       "name": "Frontend разработчик",
//       "city": "Москва",
//       "salary": "100000",
//       "published_at": "2013-07-08T16:17:21+0400",
//       "short_description": "Ищем специалиста с 3 годами опыта",
//       "space": "office",
//       "skills": "React, Next, JS",
//       "experience": "3-5 лет"
//     },
//     {
//       "id": 2,
//       "company_name": "ТехноСервис",
//       "name": "Backend разработчик",
//       "city": "Санкт-Петербург",
//       "salary": "120000",
//       "published_at": "2015-03-14T09:22:35+0300",
//       "short_description": "Нужен опытный бекендер от 2 лет",
//       "space": "remote",
//       "skills": "Python, Django, PostgreSQL",
//       "experience": "2-3 года"
//     },
//     {
//       "id": 3,
//       "company_name": "Яндекс",
//       "name": "Fullstack разработчик",
//       "city": "Москва",
//       "salary": "180000",
//       "published_at": "2018-11-02T14:05:47+0500",
//       "short_description": "Fullstack с опытом от 4 лет",
//       "space": "hybrid",
//       "skills": "JavaScript, React, Node.js, MongoDB",
//       "experience": "более 5 лет"
//     },
//     {
//       "id": 4,
//       "company_name": "Альфа-Банкинг",
//       "name": "DevOps инженер",
//       "city": "Новосибирск",
//       "salary": "150000",
//       "published_at": "2020-05-21T11:30:12+0400",
//       "short_description": "Ищем DevOps с опытом от 3 лет",
//       "space": "office",
//       "skills": "Docker, Kubernetes, AWS, Terraform",
//       "experience": "3-5 лет"
//     },
//     {
//       "id": 5,
//       "company_name": "ВК",
//       "name": "Data Scientist",
//       "city": "Москва",
//       "salary": "200000",
//       "published_at": "2017-09-18T08:45:56+0300",
//       "short_description": "Дата-сайентист, опыт от 2 лет",
//       "space": "remote",
//       "skills": "Python, Pandas, TensorFlow, SQL",
//       "experience": "5-7 лет"
//     },
//     {
//       "id": 6,
//       "company_name": "СберТех Новаторство",
//       "name": "Аналитик данных",
//       "city": "Екатеринбург",
//       "salary": "110000",
//       "published_at": "2014-12-01T19:20:33+0400",
//       "short_description": "Аналитик с опытом от 1 года",
//       "space": "hybrid",
//       "skills": "SQL, Excel, Tableau, Python",
//       "experience": "1-2 года"
//     },
//     {
//       "id": 7,
//       "company_name": "Озон",
//       "name": "Менеджер продукта",
//       "city": "Москва",
//       "salary": "170000",
//       "published_at": "2021-06-17T13:15:44+0500",
//       "short_description": "Продуктолог с опытом от 3 лет",
//       "space": "office",
//       "skills": "Product Management, Agile, Jira, Confluence",
//       "experience": "3-5 лет"
//     },
//     {
//       "id": 8,
//       "company_name": "Кассперский",
//       "name": "UI/UX дизайнер",
//       "city": "Казань",
//       "salary": "95000",
//       "published_at": "2016-08-25T10:00:00+0300",
//       "short_description": "Дизайнер с портфолио от 2 лет",
//       "space": "remote",
//       "skills": "Figma, Sketch, Adobe XD, Prototyping",
//       "experience": "2-3 года"
//     },
//     {
//       "id": 9,
//       "company_name": "Авито",
//       "name": "QA инженер",
//       "city": "Нижний Новгород",
//       "salary": "105000",
//       "published_at": "2019-02-11T17:40:22+0400",
//       "short_description": "QA инженер, опыт от 2 лет",
//       "space": "hybrid",
//       "skills": "Selenium, JUnit, Postman, Git",
//       "experience": "2-3 года"
//     },
//     {
//       "id": 10,
//       "company_name": "Додо Пицца",
//       "name": "Системный администратор",
//       "city": "Самара",
//       "salary": "80000",
//       "published_at": "2022-09-05T08:55:11+0500",
//       "short_description": "Сисадмин с опытом от 1 года",
//       "space": "office",
//       "skills": "Linux, Windows Server, Networking, Bash",
//       "experience": "1-2 года"
//     },
//     {
//       "id": 11,
//       "company_name": "Замкнутый круг",
//       "name": "Frontend разработчик",
//       "city": "Москва",
//       "salary": "100000",
//       "published_at": "2013-07-08T16:17:21+0400",
//       "short_description": "Ищем специалиста с 3 годами опыта",
//       "space": "office",
//       "skills": "React, Next, JS",
//       "experience": "3-5 лет"
//     },
//     {
//       "id": 12,
//       "company_name": "ТехноСервис",
//       "name": "Backend разработчик",
//       "city": "Санкт-Петербург",
//       "salary": "120000",
//       "published_at": "2015-03-14T09:22:35+0300",
//       "short_description": "Нужен опытный бекендер от 2 лет",
//       "space": "remote",
//       "skills": "Python, Django, PostgreSQL",
//       "experience": "2-3 года"
//     },
//     {
//       "id": 13,
//       "company_name": "Яндекс",
//       "name": "Fullstack разработчик",
//       "city": "Москва",
//       "salary": "180000",
//       "published_at": "2018-11-02T14:05:47+0500",
//       "short_description": "Fullstack с опытом от 4 лет",
//       "space": "hybrid",
//       "skills": "JavaScript, React, Node.js, MongoDB",
//       "experience": "более 5 лет"
//     },
//     {
//       "id": 14,
//       "company_name": "Альфа-Банкинг",
//       "name": "DevOps инженер",
//       "city": "Новосибирск",
//       "salary": "150000",
//       "published_at": "2020-05-21T11:30:12+0400",
//       "short_description": "Ищем DevOps с опытом от 3 лет",
//       "space": "office",
//       "skills": "Docker, Kubernetes, AWS, Terraform",
//       "experience": "3-5 лет"
//     },
//     {
//       "id": 15,
//       "company_name": "ВК",
//       "name": "Data Scientist",
//       "city": "Москва",
//       "salary": "200000",
//       "published_at": "2017-09-18T08:45:56+0300",
//       "short_description": "Дата-сайентист, опыт от 2 лет",
//       "space": "remote",
//       "skills": "Python, Pandas, TensorFlow, SQL",
//       "experience": "5-7 лет"
//     },
//     {
//       "id": 16,
//       "company_name": "СберТех Новаторство",
//       "name": "Аналитик данных",
//       "city": "Екатеринбург",
//       "salary": "110000",
//       "published_at": "2014-12-01T19:20:33+0400",
//       "short_description": "Аналитик с опытом от 1 года",
//       "space": "hybrid",
//       "skills": "SQL, Excel, Tableau, Python",
//       "experience": "1-2 года"
//     },
//     {
//       "id": 17,
//       "company_name": "Озон",
//       "name": "Менеджер продукта",
//       "city": "Москва",
//       "salary": "170000",
//       "published_at": "2021-06-17T13:15:44+0500",
//       "short_description": "Продуктолог с опытом от 3 лет",
//       "space": "office",
//       "skills": "Product Management, Agile, Jira, Confluence",
//       "experience": "3-5 лет"
//     },
//     {
//       "id": 18,
//       "company_name": "Кассперский",
//       "name": "UI/UX дизайнер",
//       "city": "Казань",
//       "salary": "95000",
//       "published_at": "2016-08-25T10:00:00+0300",
//       "short_description": "Дизайнер с портфолио от 2 лет",
//       "space": "remote",
//       "skills": "Figma, Sketch, Adobe XD, Prototyping",
//       "experience": "2-3 года"
//     },
//     {
//       "id": 19,
//       "company_name": "Авито",
//       "name": "QA инженер",
//       "city": "Нижний Новгород",
//       "salary": "105000",
//       "published_at": "2019-02-11T17:40:22+0400",
//       "short_description": "QA инженер, опыт от 2 лет",
//       "space": "hybrid",
//       "skills": "Selenium, JUnit, Postman, Git",
//       "experience": "2-3 года"
//     },
//     {
//       "id": 20,
//       "company_name": "Додо Пицца",
//       "name": "Системный администратор",
//       "city": "Самара",
//       "salary": "80000",
//       "published_at": "2022-09-05T08:55:11+0500",
//       "short_description": "Сисадмин с опытом от 1 года",
//       "space": "office",
//       "skills": "Linux, Windows Server, Networking, Bash",
//       "experience": "1-2 года"
//     },
//   ] };
            
//             let jobs = mockData.jobs;
//             if (search) {
//                 jobs = jobs.filter(j => j.name.toLowerCase().includes(search.toLowerCase()));
//             }
            
//             return jobs.map(job => ({
//                 id: job.id,
//                 title: job.name,
//                 employer: job.company_name,
//                 salary: job.salary,
//                 experience: job.experience,
//                 space: job.space,
//                 city: job.city
//             }));
//         }
//     }
// );