import React from 'react';
import { NavLink } from 'react-router-dom';
const Navigation = () => {
    return (
        <div className='navigation'>
        <ul className='ul'>
            <li><NavLink to="/">Startseite</NavLink></li>
            <li><NavLink to="/about">Über mich</NavLink></li>
            <li><NavLink to="/projects">Projekte</NavLink></li>
            <li><NavLink to="/contact">Kontakt</NavLink></li>
        </ul> 
        </div>
    );
};

export default Navigation;