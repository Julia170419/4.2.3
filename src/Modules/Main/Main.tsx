import { ListSearch } from "../../Components/ListSearch/ListSearch";
import { Skills } from "../../Components/Skills/Skills";
import { ItemCard } from '../../Components/Card/Card'
import { fetchCards } from "../../reducers/CardsThunks";
import { togglePage, setSearchFilter, toggleCityFilter, setSkills } from "../../reducers/CardSlice";
import { useTypedSelector, useTypedDispatch } from '../../hooks/redux';
import { Navigation } from "../../UI/Navigation/Navigation";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Left from '../../assets/left.svg?react'
import LeftVector from '../../assets/leftVector.svg?react'
import Right from '../../assets/right.svg?react'
import RightVector from '../../assets/rightVector.svg?react'
import style from './style.module.scss'

export function Main () {
    const { cardList, isLoading, filters, error, currentPage, totalPages } = useTypedSelector(state => state.cardReducer);
    const dispatch = useTypedDispatch();
    const skills = filters.skills;
    const search = filters.search;
    const city = filters.city;
    const [searchParams, setSearchParams] = useSearchParams();
    const [firstRender, setFirstRender] = useState<boolean>(true);

    useEffect(() => {
        const search = searchParams.get('search');
        const city = searchParams.get('city');
        const skills = searchParams.get('skills');
        const page = searchParams.get('page');

        if (search !== null) dispatch(setSearchFilter(search));
        if (city !== null) dispatch(toggleCityFilter(city || 'Все города'));
        if (skills !== null) dispatch(setSkills(skills.split(',').filter(Boolean)));
        if (page !== null) dispatch(togglePage(Number(page)));
        
        setFirstRender(false);
    }, [dispatch])

    useEffect(() => {
        if (firstRender) return;
        setSearchParams({
            ...(search && { search }),
            ...(city !== 'Все города' && { city }),
            ...(skills.length > 0 && { skills: skills.join(',') }),
            ...(currentPage > 1 && { page: String(currentPage) }),
        }, { replace: true });
    }, [firstRender, search, city, skills, currentPage]);

useEffect(() => {
    if (firstRender) return;
    dispatch(fetchCards({
        search,
        city: city === 'Все города' ? undefined : city,
        skills: skills.join(','),
        page: currentPage,
    }));
    }, [firstRender, search, city, skills, currentPage]);

    const handlePage = (page: number) => {
        dispatch(togglePage(page))
    }

    return (
        <main className={style.main}>
            <div className={style.container}>
            <ListSearch />
            <div className={style['main-container']}>
            <Skills className={style.skills} />
            <ul className={style['cards-list']}>
      {isLoading && 'Загрузка'}
      {error && <div className='error'>{error}</div>}
      {Array.isArray(cardList) && cardList.map((card) => (
        <ItemCard
        key={card.id}
        {...card}
        className={style.card}
        />
      ))}
    </ul>
    </div>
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
    </div>
        </main>
    )
}