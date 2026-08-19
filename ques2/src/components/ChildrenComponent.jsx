function Box({ children }) {

    return (
        <div className="box">
            {children}
        </div>
    );
}

function ChildrenComponent() {

    return (
        <div>
            <h2>Children / Containment</h2>

            <Box>
                <h3>Hello Student</h3>
                <p>This content is passed using children.</p>
            </Box>

        </div>
    );
}

export default ChildrenComponent;