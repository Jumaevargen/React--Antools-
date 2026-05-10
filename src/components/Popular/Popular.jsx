import './Popular.css';
import PopularBlock from './PopularBlock';
import PopularBtnEnd from './PopularBtnEnd/PopularBtnEnd';
import PopularText from './PopularText/PopularText';

<PopularBlock />;

function Popular() {
  const tools = [
    {
      id: 1,
      name: 'FIGMA',
      status: 'Free',
      description: [
        'Lorem ipsum dolor sit amet, consectetur ',
        <br />,
        'adipiscing elit.',
      ],
      icon: '/Figma.svg',
    },
    {
      id: 2,
      name: 'Sketch',
      status: 'Trial & Paid',
      description: [
        'Lorem ipsum dolor sit amet, consectetur ',
        <br />,
        'adipiscing elit.',
      ],
      icon: '/Gold.svg',
    },

    {
      id: 3,
      name: 'Visual Studio Code',
      status: 'Free',
      description: [
        'Lorem ipsum dolor sit amet, consectetur ',
        <br />,
        'adipiscing elit.',
      ],
      icon: '/VsCode.svg',
    },
    {
      id: 4,
      name: 'Notion',
      status: 'Free & Paid',
      description: [
        'Lorem ipsum dolor sit amet, consectetur ',
        <br />,
        'adipiscing elit.',
      ],
      icon: '/Notion.svg',
    },
    {
      id: 5,
      name: 'Slack',
      status: 'Free & Paid',
      description: [
        'Lorem ipsum dolor sit amet, consectetur ',
        <br />,
        'adipiscing elit.',
      ],
      icon: '/Slack.svg',
    },
    {
      id: 6,
      name: 'Invision',
      status: 'Free & Paid',
      description: [
        'Lorem ipsum dolor sit amet, consectetur ',
        <br />,
        'adipiscing elit.',
      ],
      icon: '/Invision.svg',
    },
  ];

  return (
    <section id='popular'>
      <div className='container'>
        <div className='popular'>
          <PopularText />
          <div className='pupularBlocks'>
            <div className='popularBlock'>
              {tools.map((tool) => (
                <PopularBlock
                  key={tool.id}
                  name={tool.name}
                  status={tool.status}
                  icon={tool.icon}
                  description={tool.description}
                />
              ))}
            </div>
          </div>
          <PopularBtnEnd />
        </div>
      </div>
    </section>
  );
}

export default Popular;
