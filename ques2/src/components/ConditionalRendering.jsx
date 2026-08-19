import { useState } from "react";

function ConditionalRendering() {

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    return (
        <div>
            <h2>Conditional Rendering</h2>

            {isLoggedIn ? (
                <p>Welcome Student!</p>
            ) : (
                <p>Please Login</p>
            )}

            <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
                {isLoggedIn ? "Logout" : "Login"}
            </button>
        </div>
    );
}

export default ConditionalRendering;