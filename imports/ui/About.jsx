import React from 'react';
import moment from 'moment';
import './about.scss';

export const About = () => (
  <div className="about">
    <h1>About Page</h1>
    <p>This is the about page</p>
    <p>Today is {moment().format('MMMM Do YYYY, h:mm:ss a')}</p>
  </div>
);
