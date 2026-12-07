import { ListSearch } from "../../Components/ListSearch/ListSearch";
import { Skills } from "../../Components/Skills/Skills";
import { ItemCard } from '../../Components/Card/Card'
import { fetchCards } from "../../reducers/CardsThunks";
import { togglePage } from "../../reducers/CardSlice";
import { useTypedSelector, useTypedDispatch } from '../../hooks/redux';
import { Navigation } from "../../UI/Navigation/Navigation";
import { useEffect } from "react";
import Left from '../../assets/left.svg?react'
import LeftVector from '../../assets/leftVector.svg?react'
import Right from '../../assets/right.svg?react'
import RightVector from '../../assets/rightVector.svg?react'
import style from './style.module.scss'

export function Main () {
    const { cardList, isLoading, error, currentPage, totalPages } = useTypedSelector(state => state.cardReducer);
    const dispatch = useTypedDispatch();

    const handlePage = (page: number) => {
        dispatch(togglePage(page))
    }

    useEffect(() => {
    dispatch(fetchCards({ page: currentPage }));
}, [currentPage, dispatch]);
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