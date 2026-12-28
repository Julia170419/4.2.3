import { HeadHunter } from './Pages/HeadHunter';
import { DescCard } from './Pages/DescCard';
import { CardsList, cardsLoader } from './Modules/CardsList/CardsList';
import { ErrorPage } from './Pages/ErrorPage';
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider, Navigate } from 'react-router-dom';

const router = createBrowserRouter(createRoutesFromElements(
  <>
  <Route path='/vacancies' element={<HeadHunter />} errorElement={<ErrorPage />}>
    <Route index element={<Navigate to="/vacancies/moscow" replace />} />
    <Route path='moscow' element={<CardsList />} loader={cardsLoader}></Route>
    <Route path='petersburg' element={<CardsList />} loader={cardsLoader}></Route>
  </Route>
  <Route path='/vacancies/moscow/:id' element={<DescCard />} errorElement={<ErrorPage />}></Route>
  <Route path='/vacancies/petersburg/:id' element={<DescCard />} errorElement={<ErrorPage />}></Route>
  <Route path='*' element={<Navigate to="/vacancies/moscow" replace />} />
  </>
))

function App() {
  return (
    <>
    <RouterProvider router={router}></RouterProvider>
    </>
  )
}

export default App
