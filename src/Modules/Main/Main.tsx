import { Tabs } from '@mantine/core';
import { ListSearch } from "../../Components/ListSearch/ListSearch";
import { Skills } from "../../Components/Skills/Skills";
import { Link, useLocation } from 'react-router-dom';
import { togglePage, setSearchFilter, setSkills } from "../../reducers/CardSlice";
import { useTypedSelector, useTypedDispatch } from '../../hooks/redux';
import { useEffect, useState } from "react";
import { Outlet, useSearchParams } from "react-router-dom";
import classNames from 'classnames';
import style from './style.module.scss';

export function Main () {
    const location = useLocation();
    const [searchParams, setSearchParams] = useSearchParams();

    const activeTab = location.pathname.includes('/petersburg')
    ? 'Saint-Petersburg'
    : 'Moscow';

    const makeTo = (path: string) => {
        const next = new URLSearchParams(searchParams);
        next.delete('page');
        next.delete('city');
        const params = next.toString();
        return params ? `${path}?${params}` : path;
    };

    const { filters, currentPage } = useTypedSelector(state => state.cardReducer);
    const dispatch = useTypedDispatch();
    const skills = filters.skills;
    const search = filters.search;
    const [firstRender, setFirstRender] = useState<boolean>(true);

    useEffect(() => {
        const search = searchParams.get('search');
        const skills = searchParams.get('skills');
        const page = searchParams.get('page');

        if (search !== null) dispatch(setSearchFilter(search));
        if (skills !== null) dispatch(setSkills(skills.split(',').filter(Boolean)));
        if (page !== null) dispatch(togglePage(page !== null ? Number(page) : 1));
        
        setFirstRender(false);
    }, [searchParams, dispatch])

    useEffect(() => {
        if (firstRender) return;
        const next = new URLSearchParams();
        if (search) next.set('search', search);
        if (skills.length > 0) next.set('skills', skills.join(','));
        if (currentPage > 1) next.set('page', String(currentPage));
        const nextStr = next.toString();
        if (nextStr !== searchParams.toString()) {
            setSearchParams(next, {replace: true});
        }
    }, [firstRender, search, skills, currentPage, searchParams, setSearchParams]);

    return (
        <main className={style.main}>
            <div className={style.container}>
            <ListSearch />
            <div className={style['main-container']}>
            <Skills className={style.skills} />
            <Tabs value={activeTab} className={style['cards-list']}>
            <Tabs.List className={style.links}>
                    <Tabs.Tab 
                    value="Moscow" 
                    renderRoot={(props) => (
                        <Link {...props} to={makeTo("/vacancies/moscow")} />
                    )}
                    // onClick={() => {
                    //         dispatch(toggleCityFilter('Москва'))
                    //         }}
                        className={classNames(style.tab, activeTab === 'Moscow' && style['tab-active'])}>
                        Москва
                    </Tabs.Tab>
                    <Tabs.Tab 
                    value="Saint-Petersburg" 
                    renderRoot={(props) => (
                        <Link {...props} to={makeTo("/vacancies/petersburg")} />
                    )}
            //         onClick={() => {
            //     dispatch(toggleCityFilter('Санкт-Петербург'))
            // }}
            className={classNames(style.tab, activeTab === 'Saint-Petersburg' && style['tab-active'])}>
                        Санкт-Петербург
                    </Tabs.Tab>
            </Tabs.List>

            <Outlet />
            </Tabs>
    </div>
    </div>
        </main>
    )
}