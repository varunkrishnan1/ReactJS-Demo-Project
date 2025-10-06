import { Route, Routes } from "react-router-dom";
import "./App.css";
import Intro from "./pages/Intro";
import Components from "./pages/Components";
import Routing from "./pages/Routing";
import Hooks from "./pages/Hooks";
import Header from "./components/Header";
import Foooter from "./components/Foooter";





function App() {
  return (
    <>
    <div className="app-layout" style={{ display: "flex" }}>
      <Header/>
      <Routes>
        <Route path="/" element={<Intro />}></Route>
        <Route path="/components" element={<Components />}></Route>
        <Route path="/routing" element={<Routing />}></Route>
        <Route path="/hooks" element={<Hooks />}></Route>
      </Routes>
     
      </div>
       <Foooter/>
    </>
  );
}

export default App;
