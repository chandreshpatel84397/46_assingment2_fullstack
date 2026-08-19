import { useState, useRef } from "react";

function StateRef() {

    const [name, setName] = useState("");

    const inputRef = useRef();

    const focusInput = () => {
        inputRef.current.focus();
    };

    return (
        <div>
            <h2>useState and useRef</h2>

            <input
                ref={inputRef}
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <button onClick={focusInput}>
                Focus Input
            </button>

            <p>Hello {name}</p>
        </div>
    );
}

export default StateRef;