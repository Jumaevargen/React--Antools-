import './Hero.css';
import HeroFon from './HeroFon/HeroFon';
import HeroText from './HeroText/HeroText';

function Hero() {
  return (
    <section id='hero'>
      <div className='container'>
        <div className='hero'>
          <HeroText />
          <HeroFon />
        </div>
      </div>
    </section>
  );
}
export default Hero;
