import { Link } from 'react-router-dom';

export const Header = () => (
  <header className="header">
    <div className="logo">FashionForge</div>
    <nav>
      <Link to="/">Home</Link>
      <Link to="/shop">Shop</Link>
      <Link to="/account">Account</Link>
    </nav>
  </header>
);
