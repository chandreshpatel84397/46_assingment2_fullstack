import { useEffect, useState } from "react";

function Students() {

    const [students, setStudents] = useState([]);

    const [search, setSearch] = useState("");

    const [semester, setSemester] = useState("");
    const [division, setDivision] = useState("");
    const [gender, setGender] = useState("");

    useEffect(() => {

        fetch("/students.json")
            .then((response) => response.json())
            .then((data) => {
                setStudents(data);
            })
            .catch((error) => {
                console.log(error);
            });

    }, []);

    const filteredStudents = students.filter((student) => {

        const searchMatch =
            student.firstname
                .toLowerCase()
                .includes(search.toLowerCase());

        const semesterMatch =
            semester === "" ||
            student.semester.toString() === semester;

        const divisionMatch =
            division === "" ||
            student.division === division;

        const genderMatch =
            gender === "" ||
            student.gender === gender;

        return (
            searchMatch &&
            semesterMatch &&
            divisionMatch &&
            genderMatch
        );
    });

    return (
        <div>

            <h2>Student Search and Filter</h2>

            <div>

                <input
                    type="text"
                    placeholder="Search by first name"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={semester}
                    onChange={(e) => setSemester(e.target.value)}
                >
                    <option value="">All Semesters</option>
                    <option value="4">Semester 4</option>
                    <option value="5">Semester 5</option>
                    <option value="6">Semester 6</option>
                </select>

                <select
                    value={division}
                    onChange={(e) => setDivision(e.target.value)}
                >
                    <option value="">All Divisions</option>
                    <option value="A">Division A</option>
                    <option value="B">Division B</option>
                    <option value="C">Division C</option>
                </select>

                <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                >
                    <option value="">All Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                </select>

            </div>

            <br />

            <table border="1" cellPadding="10">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Semester</th>
                        <th>Division</th>
                        <th>Gender</th>
                    </tr>
                </thead>

                <tbody>

                    {filteredStudents.map((student) => (

                        <tr key={student.id}>

                            <td>{student.id}</td>
                            <td>{student.firstname}</td>
                            <td>{student.lastname}</td>
                            <td>{student.semester}</td>
                            <td>{student.division}</td>
                            <td>{student.gender}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default Students;