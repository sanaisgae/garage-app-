import { Link, useNavigate } from 'react-router-dom';
import '../ChoosePage/choosepage.css'
import carIcon from '../assets/asset1.png';
import { useCar } from '../context/useCar.jsx';

function ChoosePage() {
  const navigate = useNavigate();
  const { selectedcar, carName } = useCar();

  const handleSavedCarClick = () => {
    if (selectedcar) {
      navigate('/select', { state: { car: selectedcar } });
    }
  };

  return (
    <div className="car-page">
      <div className="checkered-header"></div>
      <div className="page-content">
        <h1 className="title">CHOOSE YOUR CAR</h1>
        <div className="car-icon-container">
          <img src={carIcon} alt="car" className="car-icon" />
        </div>
        <div className="buttons-container">
          <Link to="/car">
            <button className="start-btn">Start</button>
          </Link>
          {selectedcar && (
            <button className="saved-car-btn" onClick={handleSavedCarClick}>
              <div className="saved-car-label">Saved Car</div>
              <div className="saved-car-name">{carName || 'Unnamed'}</div>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ChoosePage;