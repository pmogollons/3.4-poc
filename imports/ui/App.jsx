import React from 'react';
import { Hello } from './Hello.jsx';
import { Info } from './Info.jsx';
import './app.scss';

export const App = () => (
  <div className="app">
    <h1>Welcome to Meteor!</h1>
    <Hello/>
    <Info/>
  </div>
);
