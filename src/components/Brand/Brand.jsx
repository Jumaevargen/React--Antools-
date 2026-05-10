import './Brand.css';
import BrandLogo from './BrandLogo/BrandLogo';
import BrandText from './BrandText/BrandText';

function Brand() {
  return (
    <section id='brand'>
      <div className='container'>
        <div className='brand'>
          <BrandText />
          <BrandLogo />
        </div>
      </div>
    </section>
  );
}

export default Brand;
