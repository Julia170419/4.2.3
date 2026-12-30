import HH from '../../assets/hh.svg?react';
import FrontEnd from '../../assets/FrontEnd.svg?react';
import User from '../../assets/user-circle.svg?react';
import { NavLink } from 'react-router-dom';
import style from './style.module.scss';
import { useTypedSelector } from '../../hooks/redux';

export function Header () {
    const city = useTypedSelector(state => state.cardReducer.city);
    return (
        <header className={style.header}>
            <div className={style['left-section']}>
                <HH />
                <FrontEnd />
            </div>
                <nav className={style.nav}>
                        <NavLink to={`/vacancies/${city}`} className={({isActive}) => isActive ? style['link--active'] : style.link}>Вакансии FE</NavLink>
                        <NavLink to="/about" className={({isActive}) => isActive ? style['link--active'] : style.link}>
                            <User />
                            Обо мне
                        </NavLink>
                </nav>
        </header>
    )
}