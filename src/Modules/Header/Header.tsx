import HH from '../../assets/hh.svg?react';
import FrontEnd from '../../assets/FrontEnd.svg?react';
import User from '../../assets/user-circle.svg?react';
import { Link } from 'react-router-dom';
// import { Routes, Route, Link } from 'react-router-dom';
import classNames from 'classnames';
import style from './style.module.scss';

export function Header () {
    return (
        <header className={style.header}>
            <div className={style['left-section']}>
                <HH />
                <FrontEnd />
            </div>
                <nav className={style.nav}>
                    <li className={style.item}>
                        <Link to="/vacancies" className={classNames(style.link, style['link--active'])}>Вакансии FE</Link>
                        <span className={classNames(style.circle, style['circle--active'])}></span>
                    </li>
                    <li className={style.item}>
                        <User />
                        <Link to="#" className={style.link}>Обо мне</Link>
                    </li>
                </nav>
        </header>
    )
}