import React from 'react';
import { asset } from '../utils/paths';
import './Logo.css';

export default function Logo({ onNavigate }) {
  return (
    <a 
      href={asset('/')} 
      onClick={event => { 
        event.preventDefault(); 
        onNavigate?.('/'); 
      }} 
      className="logo" 
      aria-label="TM Production home"
    >
      <img className="logo-image" src={asset('/tm-logo.png')} alt="TM Production" />
    </a>
  );
}
