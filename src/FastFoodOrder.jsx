import { useState, useRef, useEffect } from 'react';

export default function FastFoodOrder() {
    const foodRef = useRef(null);
    const drinkRef = useRef(null);
    const typingTimeoutRef = useRef(null);
    const [readyMessage, setReadyMessage] = useState(false);

    const handleFocusFood = () => {
        foodRef.current.focus();
    };

    const handleFocusDrink = () => {
        drinkRef.current.focus();
    };

    const handleTyping = () => {
        setReadyMessage(false);

        if (typingTimeoutRef.current) {
            clearTimeout(typingTimeoutRef.current);
        }

        typingTimeoutRef.current = setTimeout(() => {
            setReadyMessage(true);
        }, 3000);
    };

    useEffect(() => {
        return () => {
            if (typingTimeoutRef.current) {
                clearTimeout(typingTimeoutRef.current);
            }
        };
    }, []);

    return (
        <div>
            <h1>🍔 Fast Food Order</h1>

            <input
                ref={foodRef}
                type="text"
                placeholder="Food"
                onChange={handleTyping}
            />

            <input
                ref={drinkRef}
                type="text"
                placeholder="Drink"
                onChange={handleTyping}
            />

            <button onClick={handleFocusFood}>Focus Food</button>
            <button onClick={handleFocusDrink}>Focus Drink</button>

            {readyMessage && <p>✅ Order ready to confirm!</p>}
        </div>
    );
}