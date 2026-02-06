import { createContext } from 'react';

// Separate file to hold the raw context so component files export only components
const carContext = createContext();
export default carContext;
export { carContext };
