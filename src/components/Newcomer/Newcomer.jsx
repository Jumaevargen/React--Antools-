import './Newcomer.css';
import NewcomerBlocks from './NewComerBlocks/NewComerBlocks';
import NewComerText from './NewComerText/NewComerText';
import NewComerBlock from './NewComerBlock';

<NewComerBlock />;

function Newcomer() {
  return (
    <section id='newComer'>
      <div className='container'>
        <div className='newComer'>
          <NewComerText />
          <NewcomerBlocks />
        </div>
      </div>
    </section>
  );
}

export default Newcomer;
