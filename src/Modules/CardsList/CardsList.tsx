import { ItemCard } from '../../Components/Card/Card'
import { useTypedSelector, useTypedDispatch } from '../../hooks/redux';
import { togglePage } from '../../reducers/CardSlice';
import { useLoaderData } from 'react-router-dom';
import type { ApiJob, ItemCardProps } from '../../types'
import { Navigation } from "../../UI/Navigation/Navigation";
import Left from '../../assets/left.svg?react'
import LeftVector from '../../assets/leftVector.svg?react'
import Right from '../../assets/right.svg?react'
import RightVector from '../../assets/rightVector.svg?react';
import type { LoaderFunctionArgs } from 'react-router-dom';
import style from './style.module.scss';

type CardsLoaderData = {
  jobs: ItemCardProps[];
  totalPages: number;
};

export function CardsList () {
    const { currentPage } = useTypedSelector(state => state.cardReducer);
    const dispatch = useTypedDispatch();
    const { jobs, totalPages } = useLoaderData() as CardsLoaderData;

const handlePage = (page: number) => {
        dispatch(togglePage(page))
    }

    return (
      <>
            <ul className={style['cards-list']}>
      {jobs.map((card) => (
        <ItemCard
        key={card.id}
        {...card}
        className={style.card}
        />
      ))}
    </ul>
    {totalPages > 1 && (
        <Navigation 
    lastIcon={RightVector}
    firstIcon={LeftVector}
    previousIcon={Left}
    nextIcon={Right} 
    total={totalPages}
    currentPage={currentPage}
    onPageChange={handlePage}
    classNames={{
        root: style.pagination,
        dots: style.dots,
        control: style['pagination-btn']
    }} />
    )}
    </>
    )
}

export async function cardsLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const apiUrl = new URL('https://kata-jobs.onrender.com/api/jobs');

  const search = url.searchParams.get('search');
  const skills = url.searchParams.get('skills');
  const page = url.searchParams.get('page');

  const isPetersburg = url.pathname.includes('/petersburg');
  const city = isPetersburg ? 'Санкт-Петербург' : 'Москва';

  if (search) apiUrl.searchParams.append('search', search);
  if (city) apiUrl.searchParams.append('city', city);
  if (skills) apiUrl.searchParams.append('skills', skills);
  if (page) apiUrl.searchParams.append('page', page);

  const response = await fetch(apiUrl.toString());

  if (!response.ok) {
    throw new Response('Not Found', {
      status: response.status,
      statusText: response.statusText || 'Not Found',
    });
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
    totalPages: data.pagination?.totalPages || 1,
  };
}