import Become from './components/Become/Become';
import Brand from './components/Brand/Brand';
import Footer from './components/Footer/Footer';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Newcomer from './components/Newcomer/Newcomer';
import Popular from './components/Popular/Popular';
import Ronald from './components/Ronald/Ronald';

function App() {
  return (
    <div className='APP-WRAPPER'>
      <Header />
      <main>
        <Hero />
        <Popular />
        <Brand />
        <Newcomer />
        <Ronald />
        <Become />
      </main>
      <Footer />
    </div>
  );
}
export default App;
