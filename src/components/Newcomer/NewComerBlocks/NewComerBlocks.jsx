import NewComerBlock from '../NewComerBlock';

function NewcomerBlocks() {
  const newcomerTools = [
    {
      id: 1,
      name: 'Zeplin',
      status: 'Free & Paid',
      icon: '/Zeplin.svg',
      description: [
        'Lorem ipsum dolor sit amet,',
        <br />,
        ' consectetur adipiscing elit.',
      ],
    },
    {
      id: 2,
      name: 'PHPStorm',
      status: 'Free',
      icon: '/PhpStorm.svg',
      description: [
        'Lorem ipsum dolor sit amet,',
        <br />,
        ' consectetur adipiscing elit.',
      ],
    },
    {
      id: 3,
      name: 'Toolbox',
      status: 'Free',
      icon: '/Toolbox.svg',
      description: [
        'Lorem ipsum dolor sit amet,',
        <br />,
        ' consectetur adipiscing elit.',
      ],
    },
    {
      id: 4,
      name: 'Procreate',
      status: 'Free',
      icon: '/Procreate.svg',
      description: [
        'Lorem ipsum dolor sit amet,',
        <br />,
        ' consectetur adipiscing elit.',
      ],
    },
  ];
  return (
    <div className='newComerBlocks'>
      {newcomerTools.map((tool) => (
        <NewComerBlock
          key={tool.id}
          name={tool.name}
          status={tool.status}
          icon={tool.icon}
          description={tool.description}
        />
      ))}
    </div>
  );
}

export default NewcomerBlocks;
