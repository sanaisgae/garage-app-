import { useState, useEffect, useCallback } from "react";
import { db } from "../../firebase.js";
import { doc, getDoc, setDoc } from "firebase/firestore";
import CarContext from "./carContext.jsx";

export const CarProvider = ({ children }) => {
    // 1. The car the user chose
    const [selectedcar, setSelectedcar] = useState(null);

    // 2. Speed level (0 up to speedLimit)
    const SPEED_LIMIT = 120;
    const [speedLevel, setSpeedLevel] = useState(0);
    const [carName, setcarName] = useState(null);

    const incrementSpeed = () => {
        setSpeedLevel(prev => (prev >= SPEED_LIMIT ? prev : prev + 10));
    }

    // Load data from Firebase on mount
    useEffect(() => {
        const loadData = async () => {
            try {
                const docRef = doc(db, "cars", "my_car");
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    const data = docSnap.data();
                    if (data.selectedcar) setSelectedcar(data.selectedcar);
                    if (data.speedLevel !== undefined) setSpeedLevel(data.speedLevel);
                    if (data.carName) setcarName(data.carName);
                }
            } catch (error) {
                console.error("Error loading car data:", error);
            }
        };
        loadData();
    }, []);

    // Save data whenever state changes
    // Using a simple effect for now. In production, you might debounce this.
    useEffect(() => {
        if (!selectedcar) return; // Don't save empty state

        const saveData = async () => {
            try {
                await setDoc(doc(db, "cars", "my_car"), {
                    selectedcar,
                    speedLevel,
                    carName: carName || null
                });
            } catch (error) {
                console.error("Error saving car data:", error);
            }
        };
        saveData();
    }, [selectedcar, speedLevel, carName]);

    // Helper to reset everything when picking a new car (memoized so SelectionPage useEffect doesn't re-run on every speed change)
    const selectThecar = useCallback((car) => {
        setSelectedcar(car);
        setSpeedLevel(0);
        setcarName(null);
    }, []);

    const savecarName = (name) => {
        setcarName(name);
    }

    // Explicit save helper to persist immediately when needed
    const saveState = async () => {
        try {
            await setDoc(doc(db, "cars", "my_car"), {
                selectedcar,
                speedLevel,
                carName: carName || null
            });
        } catch (error) {
            console.error("Error forcing save car data:", error);
        }
    }

    return (
        <CarContext.Provider value={{
            selectedcar,
            selectThecar,
            speedLevel,
            speedLimit: SPEED_LIMIT,
            incrementSpeed,
            carName,
            savecarName,
            saveState
        }}>
            {children}
        </CarContext.Provider>
    )
} 