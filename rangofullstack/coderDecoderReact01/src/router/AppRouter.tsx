import { Route, Routes } from 'react-router-dom'

import MainLayout from '@/layouts/MainLayout/MainLayout';
import Home from '@/pages/Home/Home';
import About from '@/pages/About/About';
import NotFound from '@/pages/NotFound/NotFound';
import MainPage from '@/pages/MainPage';
import TestPage from '@/pages/TestPage'

const AppRouter = () => {
    return <Routes>
        <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="*" element={<NotFound />} />
            <Route path="pro" element={<MainPage/>} />
            <Route path="test" element={<TestPage />} />
        </Route>
    </Routes>
};

export default AppRouter;