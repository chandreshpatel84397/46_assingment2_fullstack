import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import FunctionComponent from "./components/FunctionComponent";
import ConditionalRendering from "./components/ConditionalRendering";
import ListComponent from "./components/ListComponent";
import StudentProfile from "./components/NestedComponent";
import ChildrenComponent from "./components/ChildrenComponent";
import Counter from "./components/Counter";
import StateRef from "./components/StateRef";
import DigitalClock from "./components/DigitalClock";
import ManualValidation from "./components/ManualValidation";
import LibraryValidation from "./components/LibraryValidation";
import Employees from "./components/Employees";
import Students from "./components/Students";

function App() {
  return (
    <BrowserRouter>

      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">

          <Link className="navbar-brand" to="/">
            React Practical
          </Link>

        </div>
      </nav>

      <div className="container mt-4">

        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/function" element={<FunctionComponent />} />

          <Route path="/conditional" element={<ConditionalRendering />} />

          <Route path="/list" element={<ListComponent />} />

          <Route path="/nested" element={<StudentProfile />} />

          <Route path="/children" element={<ChildrenComponent />} />

          <Route path="/counter" element={<Counter />} />

          <Route path="/stateref" element={<StateRef />} />

          <Route path="/clock" element={<DigitalClock />} />

          <Route path="/manualvalidation" element={<ManualValidation />} />

          <Route path="/libraryvalidation" element={<LibraryValidation />} />

          <Route path="/employees" element={<Employees />} />

          <Route path="/students" element={<Students />} />

        </Routes>

      </div>

    </BrowserRouter>
  );
}

function Home() {
  return (
    <div>

      <h2>React Assignment</h2>

      <div className="list-group">

        <Link className="list-group-item" to="/function">
          Function Component
        </Link>

        <Link className="list-group-item" to="/conditional">
          Conditional Rendering
        </Link>

        <Link className="list-group-item" to="/list">
          List Component
        </Link>

        <Link className="list-group-item" to="/nested">
          Nested Components
        </Link>

        <Link className="list-group-item" to="/children">
          Children Component
        </Link>

        <Link className="list-group-item" to="/counter">
          Counter
        </Link>

        <Link className="list-group-item" to="/stateref">
          useState & useRef
        </Link>

        <Link className="list-group-item" to="/clock">
          Digital Clock
        </Link>

        <Link className="list-group-item" to="/manualvalidation">
          Manual Validation
        </Link>

        <Link className="list-group-item" to="/libraryvalidation">
          Formik + Yup Validation
        </Link>

        <Link className="list-group-item" to="/employees">
          Employees JSON
        </Link>

        <Link className="list-group-item" to="/students">
          Students Search & Filter
        </Link>

      </div>

    </div>
  );
}

export default App;