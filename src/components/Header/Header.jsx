import './Header.css';
import HeaderBtn from './HeaderBtn/HeaderBtn';
import HeaderLogo from './HeaderLogo/HeaderLogo';
import HeaderNav from './HeaderNav/HeaderNav';

function Header() {
  return (
    <header id='header'>
      <div className='container'>
        <div className='header'>
          <HeaderLogo />
          <HeaderNav />
          <HeaderBtn />
        </div>
      </div>
    </header>
  );
}

export default Header;
