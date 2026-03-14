
import React from "react";
import {BrowserRouter,Routes,Route} from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Students from "./pages/Students";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Dashboard from "./pages/Dashboard";

function App(){

return(
<BrowserRouter>

<Navbar/>

<Routes>
<Route path="/" element={<Home/>}/>
<Route path="/students" element={<Students/>}/>
<Route path="/about" element={<About/>}/>
<Route path="/contact" element={<Contact/>}/>
<Route path="/dashboard" element={<Dashboard/>}/>
</Routes>

</BrowserRouter>
)
}

export default App;
