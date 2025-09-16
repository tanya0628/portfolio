import React from "react";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Projects from "./components/Projects";

function App() {
  return (
    <>
    <Navbar/>
      <Home />
      <About/>
       <Experience/>
      <Projects/>
      <Contact/>
     
    </>
  );
}

export default App;
