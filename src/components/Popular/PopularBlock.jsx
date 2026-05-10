function PopularBlock({ icon, name, status, description }) {
  return (
    <div className='popular-card'>
      <div className='card-header'>
        <img src={icon} alt={name} className='card-icon' />
        <div className='card-title'>
          <h3>{name}</h3>
          <span className='card-status'>{status}</span>
        </div>
      </div>

      <p className='card-description'>{description}</p>

      <div className='card-footer'>
        <div className='card-actions'>
          <button className='action-btn'> </button>
          <button className='action-btn'> </button>
        </div>
        <button className='visit-btn'>Visit</button>
      </div>
    </div>
  );
}
export default PopularBlock;
