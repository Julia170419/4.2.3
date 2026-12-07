import { Input } from '../../UI/Input/Input'
import { ActionButton } from '../../UI/Button/Button';
import { fetchCards } from '../../reducers/CardsThunks';
import { setSearchFilter } from '../../reducers/CardSlice';
import { useTypedSelector, useTypedDispatch } from '../../hooks/redux';
import Search from '../../assets/search.svg?react';
import style from './styles.module.scss'

export function ListSearch () {
    const dispatch = useTypedDispatch();
    const filters = useTypedSelector(state => state.cardReducer.filters)
    const handleSearch = () => {
        dispatch(fetchCards({
            search: filters.search,
            city: filters.city === 'Все города' ? '' : filters.city,
            skills: filters.skills.join(',')
        }))
    }

    return (
        <div className={style.container}>
            <div className={style['header-container']}>
                <h1 className={style.header}>Список вакансий</h1>
                <h2 className={style['mini-header']}>по профессии Frontend-разработчик</h2>
            </div>
            <div className={style['input-container']}>
                <Input 
                value={filters.search}
                onChange={(e) => dispatch(setSearchFilter(e.target.value))}
                classNames={{
                wrapper: style.wrapper,
                input: style.input,
                section: style.section,
      }}
                placeholder='Должность или название компании'
                leftSection={<Search />}
                />
                <ActionButton
                className={style.btn}
                text='Найти'
                onClick={handleSearch}
                />
            </div>
        </div>
    )
}