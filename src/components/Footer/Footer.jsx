import './Footer.css';
import FooterLogo from './FooterLogo/FooterLogo';
import FooterNavOne from './FooterNavOne/FooterNavOne';
import FooterNavThree from './FooterNavThree/FooterNavThree';
import FooterNavTwo from './FooterNavTwo/FooterNavTwo';

function Footer() {
  return (
    <footer id='footer'>
      <div className='container'>
        <div className='footer'>
          <FooterLogo />

          <FooterNavOne />

          <FooterNavTwo />

          <FooterNavThree />
        </div>
      </div>
    </footer>
  );
}

export default Footer;
