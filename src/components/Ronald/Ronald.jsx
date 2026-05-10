import './Ronald.css';
import RonaldImg from './RonaldImg/RonaldImg';
import RonaldText from './RonaldText/RonaldText';

function Ronald() {
  return (
    <section id='ronald'>
      <div className='container'>
        <div className='ronald'>
          <RonaldImg />
          <RonaldText />
        </div>
      </div>
    </section>
  );
}

export default Ronald;
