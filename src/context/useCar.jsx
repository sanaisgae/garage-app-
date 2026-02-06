import { useContext } from 'react';
import { carContext } from './carContext.jsx';

export const useCar = () => {
    return useContext(carContext);
};
