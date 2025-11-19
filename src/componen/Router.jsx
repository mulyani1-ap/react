import React from 'react';
import { Route, Routes } from 'react-router';
import Home from '../page/Home';
import About from '../page/About';

export default function Router() {
    return(
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path ='/About ' element={<About/>}/>
        </Routes>
    );
}