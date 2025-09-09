import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Header from './Components/Header';

function App() {


  return (
    <div className="App">
      <Router>
        <Header/>
        <Routes>
          <Route path="/" element={<Home></Home>} />
          <Route path="/about" element={<h1>About Page</h1>} />
        </Routes>
      </Router>
     
    </div>
  );
}

export default App;
