function NewComerBlock({ icon, name, status, description }) {
  return (
    <div className='newComer-card'>
      <div className='newComer-header'>
        <img src={icon} alt={name} className='card-icon' />
        <div className='newComer-title'>
          <h3>{name}</h3>
          <span className='newComer-status'>{status}</span>
        </div>
      </div>

      <p className='newComer-description'>{description}</p>

      <div className='newComer-footer'>
        <div className='newComer-actions'>
          <button> </button>
          <button> </button>
        </div>
        <button className='visit-btn'>Visit</button>
      </div>
    </div>
  );
}

export default NewComerBlock;
