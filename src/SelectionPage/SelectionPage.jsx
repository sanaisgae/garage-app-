import { useEffect, useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import './selectionpage.css'
import { useCar } from '../context/useCar.jsx';
import asset8 from '../assets/asset8.png';

function SelectionPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const car = location.state?.car;

    const { selectThecar, saveState, speedLevel = 0, incrementSpeed, speedLimit = 120, carName, savecarName } = useCar();
    const [nameInput, setNameInput] = useState(carName || '');
    const [saved, setSaved] = useState(false);

    const hasReachedLimit = speedLevel >= speedLimit;
    const hasNamedCar = carName && carName.trim() !== '';

    useEffect(() => {
        if (car) selectThecar(car);
    }, [car, selectThecar]);

    const handleSaveName = async () => {
        const name = nameInput.trim();
        if (!name) return;
        // update context immediately
        savecarName(name);
        // ensure persistent storage is written immediately
        if (saveState) {
            try {
                await saveState();
            } catch (err) {
                console.error('Error saving state:', err);
            }
        }
        setSaved(true);
        // briefly show saved state on button
        setTimeout(() => setSaved(false), 2000);
    };

    const handlePedalClick = () => {
        if (hasReachedLimit && hasNamedCar) {
            navigate('/');
        } else {
            incrementSpeed();
        }
    };

    const handlePedalKeyDown = (e) => {
        if (e.key === 'Enter') {
            handlePedalClick();
        }
    };

    return (
        <div className="finish-page">
            <div className="finish-border-frame">
                {/* Finish Header */}
                <div className="finish-header">
                    <div className="checkered-flag left-flag"></div>
                    <h1 className="finish-title">FINISH</h1>
                    <div className="checkered-flag right-flag"></div>
                </div>

                {/* Car Display Section */}
                <div className="car-display-section">
                    <div className="car-display-box">
                        {car && <img src={car.image} alt={car.name} className="selected-car-image" />}
                    </div>
                    {!hasReachedLimit && (
                        <div className="congrats-text-box">
                            <p className="congrats-text">Congrats, You are the owner of this car. Now test it.</p>
                        </div>
                    )}
                    {hasReachedLimit && !hasNamedCar && (
                        <div className="name-input-box">
                            <p className="give-name-text">Give your car a name</p>
                            <input
                                type="text"
                                value={nameInput}
                                onChange={(e) => setNameInput(e.target.value)}
                                placeholder="Enter car name"
                                className="name-input"
                            />
                            <button
                                type="button"
                                className="save-name-btn"
                                onClick={handleSaveName}
                                disabled={!nameInput.trim() || saved}
                            >
                                {saved ? 'Saved' : 'Save Name'}
                            </button>
                        </div>
                    )}
                    {hasReachedLimit && hasNamedCar && (
                        <div className="car-name-display">
                            <p className="your-car-label">Your car is named to</p>
                            <p className="car-name-text">{carName}</p>
                            {car && <img src={car.image} alt={carName} className="named-car-image" />}
                        </div>
                    )}
                </div>

                {/* Checkered Pattern Section */}
                <div className="checkered-divider"></div>

                {/* Speed Level Section */}
                <div className="speed-section">
                    <div className="speedometer">
                        <img src={asset8} alt="Speedometer" className="speedometer-img" />
                        <div className="speedometer-mask" aria-hidden />
                        <div 
                            className="speedometer-needle"
                            style={{ 
                                transform: `rotate(${(speedLevel / speedLimit) * 240 - 120}deg)` 
                            }}
                            aria-hidden
                        />
                    </div>
                    <p className="speed-label">SPEED LEVEL</p>
                    <p className="speed-value">{speedLevel} / {speedLimit}</p>
                </div>

                {/* Pedals Section - gas pedal (right) is clickable */}
                <div className="pedals-section">
                    <div className="pedal pedal-1" title="Clutch"></div>
                    <div className="pedal pedal-2" title="Brake"></div>
                    <div 
                        className="pedal pedal-3 gas-pedal" 
                        title={hasReachedLimit && hasNamedCar ? "Gas - click to go home" : "Gas - click to accelerate"}
                        onClick={handlePedalClick}
                        role="button"
                        tabIndex={0}
                        onKeyDown={handlePedalKeyDown}
                    ></div>
                </div>
            </div>

            <Link to="/car" className="back-link">
                <button className="back-btn" onClick={() => { handleSaveName(); saveState?.(); }}>← Back to Cars</button>
            </Link>
        </div>
    )
}

export default SelectionPage;