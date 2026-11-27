import React from 'react';
import './Logo.css';

export default function Logo({ onNavigate }) {
  return <a href="/" onClick={event => { event.preventDefault(); onNavigate?.('/'); }} className="logo" aria-label="TM Production home"><img className="logo-image" src="/tm-logo.png" alt="TM Production" /></a>;
}
