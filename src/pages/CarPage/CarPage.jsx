import { useNavigate, Link } from 'react-router-dom';
import './carpage.css'
import car1 from '../../assets/car1.png';
import car2 from '../../assets/car2.png';
import car3 from '../../assets/car3.png';
import car4 from '../../assets/car4.png';
import car5 from '../../assets/car5.png';

function CarPage() {
    const navigate = useNavigate();


    const cars = [
        { id: 1, image: car1, name: 'Car 1', description: 'Sleek and powerful sports car with outstanding acceleration' },
        { id: 2, image: car2, name: 'Car 2', description: 'Classic design meets modern performance and comfort' },
        { id: 3, image: car3, name: 'Car 3', description: 'Versatile sports car with excellent handling and reliability' },
        { id: 4, image: car4, name: 'Car 4', description: 'Elegant luxury vehicle with premium features' },
        { id: 5, image: car5, name: 'Car 5', description: 'High-performance machine engineered for speed' }
    ];

    const handleCarClick = (car) => {
        navigate('/select', { state: { car } });
    };

    return (
        <div className="car-selection-page">
            <div className="border-frame">
                <div className="car-selection-content">
                    <h1 className="selection-title">
                        <span className="your-car-bold">SELECT</span>
                        <span className="your-car-bold">YOUR CAR</span>
                    </h1>
                    <div className="cars-grid">
                        {cars.map((car) => (
                            <div 
                                key={car.id} 
                                className="car-item"
                                onClick={() => handleCarClick(car)}
                            >
                                <div className="car-content">
                                  <img src={car.image} alt={car.name} className="car-image" />
                                  <p className="car-description">{car.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <Link to="/" className="back-link">
                <button className="back-btn">← Back to Home</button>
            </Link>
        </div>
    )
}
export default CarPage;