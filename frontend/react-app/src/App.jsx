import { Route, Routes } from 'react-router-dom';
import { Header } from './components/Header';
import { AccountPage } from './pages/AccountPage';
import { HomePage } from './pages/HomePage';

export const App = () => (
  <>
    <Header />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/shop" element={<HomePage />} />
      <Route path="/account" element={<AccountPage />} />
    </Routes>
  </>
);
