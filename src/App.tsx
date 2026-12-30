import { Main } from './Modules/Main/Main';
import { DescriptionCard } from './Modules/DescriptionCard/DescriptionCard';
import { CardsList, cardsLoader } from './Modules/CardsList/CardsList';
import { ErrorPage } from './Pages/ErrorPage';
import { Layout } from './Pages/Layout';
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider, Navigate } from 'react-router-dom';
import { AboutCard } from './Pages/AboutCard/AboutCard';

const router = createBrowserRouter(createRoutesFromElements(
  <>
  <Route path='/' element={<Layout />} errorElement={<ErrorPage />}>
    <Route index element={<Navigate to="/vacancies/moscow" replace />} />
    <Route path='/vacancies' element={<Main />}>
      <Route index element={<Navigate to="moscow" replace />} />
      <Route path='moscow' element={<CardsList />} loader={cardsLoader}></Route>
      <Route path='petersburg' element={<CardsList />} loader={cardsLoader}></Route>
    </Route>
    <Route path='/vacancies/moscow/:id' element={<DescriptionCard />}></Route>
    <Route path='/vacancies/petersburg/:id' element={<DescriptionCard />}></Route>
    <Route path='*' element={<Navigate to="/vacancies/moscow" replace />} />
    <Route path='/about' element={<AboutCard />}></Route>
  </Route>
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
