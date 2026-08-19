function StudentName() {
    return <h3>Student Name: Chandresh</h3>;
}

function StudentCourse() {
    return <p>Course: Msc IT</p>;
}

function StudentCollege() {
    return <p>College: VNSGU</p>;
}

export default function StudentProfile() {
    return (
        <div>
            <h2>Nested Components</h2>

            <StudentName />
            <StudentCourse />
            <StudentCollege />
        </div>
    );
}

