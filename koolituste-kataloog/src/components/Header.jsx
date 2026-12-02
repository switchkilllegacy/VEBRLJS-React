import Navigation from './Navigation';

function Header() {
  return (
    <header className="site-header">
      <div className="container header-content">
        <span className="logo">Õpikeskus</span>
        <Navigation />
      </div>
    </header>
  );
}

export default Header;
