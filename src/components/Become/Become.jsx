import './Become.css';
import BecomeBottom from './BecomeBottom/BecomeBottom';
import BecomeTop from './BecomeTop/BecomeTop';

function Become() {
  return (
    <section id='become'>
      <div className='container'>
        <div className='become'>
          <BecomeTop />
          <BecomeBottom />
        </div>
      </div>
    </section>
  );
}

export default Become;
