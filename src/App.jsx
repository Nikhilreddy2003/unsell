import React, { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Shop from './Shop';
import Men from './Men';
import Women from './Women';
import About from './About';
import Services from './Services';
import Nav from './Nav';
import Login from './Login';
import Test from './Test';
import './App.css';
import Kids from './Kids';

function NotFound() {
  return <h2>404 - Page Not Found</h2>;
}
function App() {
  return(
    <div>
      <BrowserRouter>
      <Nav/>
      <Routes>
        <Route path='/about' element={<About/>}/>
        <Route path='/shop' element={<Shop/>}>
        <Route path='men' element={<Men/>}/>
        <Route path='women' element={<Women/>}/>
        <Route path='Kids' element={<Kids/>} />
        </Route>
        <Route path='/services' element={<Services/>}/>
        <Route path='/test' element={<Test/>}/>
        <Route path='/login' element={<Login/>}/>
        </Routes>
        </BrowserRouter>
        </div>
  )
}
export default App
