import React from 'react';
import moment from 'moment';

export const Today = () => {
  return (
    <div>
      <p>Today is {moment().format('MMMM Do YYYY, h:mm:ss a')}</p>
    </div>
  );
};