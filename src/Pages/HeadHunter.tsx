import { DescriptionCard } from '../Modules/DescriptionCard/DescriptionCard';
import { Header } from '../Modules/Header/Header';
import { Main } from '../Modules/Main/Main';
import { Routes, Route, Navigate } from 'react-router-dom';

export function HeadHunter () {
    return (
        <>
        <Header />
        <Routes>
            <Route path='/vacancies' element={<Main />}></Route>
            <Route path='/vacancies/:id' element={<DescriptionCard />}></Route>
            <Route path='*' element={<Navigate to="/vacancies" replace />} />
        </Routes>
        </>
    )
}