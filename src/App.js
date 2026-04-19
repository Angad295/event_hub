import { BrowserRouter, Routes, Route } from "react-router-dom";
import logo from "./logo.svg";
import Footer from "./components/footer.jsx";
import Navbar from "./components/navbar.jsx";
import Esports from "./pages/esports.jsx";
import Coding from "./pages/coding.jsx";
import Fests from "./pages/fests.jsx";
import Sports from "./pages/sports.jsx";
import Sidebar from "./components/Sidebar.jsx";
import CodingLayout from "./layouts/CodingLayout.jsx";
import SolveProblem from "./pages/SolveProblem.jsx";

// Example Pages
function Home() {
  return (
    <header className="App-header">
      <h1 className="text-3xl font-bold mt-4">Home Page</h1>
      <img src={logo} className="App-logo" alt="logo" />
    </header>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/esports" element={<Esports />} />
        <Route path="/sports" element={<Sports />} />
        <Route path="/fest" element={<Fests />} />

        {/* Coding section with sidebar */}
        <Route path="/coding" element={<CodingLayout />}>
          <Route index element={<Coding />} />
          <Route path=":id" element={<SolveProblem />} />
        </Route>
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
