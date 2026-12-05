
import { useMemo, useState } from "react";

function UseMemoHooks() {
    const [price, setPrice] = useState(100);
    const [quantity, setQuantity] = useState(2);
    const [name, setName] = useState("John");

    const total = useMemo(() => {
        console.log("Calculating total...");

        return price * quantity;
    }, [price, quantity]);

    console.log("Component rendered!");

    return (
        <>
            <h2>Shopping Cart</h2>

            <p>Price: {price}</p>
            <p>Quantity: {quantity}</p>
            <h3>Total: {total}</h3>

            <button onClick={() => setPrice(price + 100)}>
                Update Price
            </button>

            <button onClick={() => setQuantity(quantity + 1)}>
                Update Quantity
            </button>

            <hr />

            <p>Customer: {name}</p>

            <button onClick={() => setName("Alex")}>
                Update Name
            </button>
        </>
    );
}

export default UseMemoHooks;
