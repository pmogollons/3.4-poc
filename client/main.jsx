import React from 'react';
import { mount } from 'react-mounter';
import { FlowRouter } from 'meteor/ostrio:flow-router-extra';

import { App } from '/imports/ui/App';


const MainLayout = ({content}) => (
  <div>
    <header>
      <a href="/">Home</a>
      <a href="/about">About</a>
    </header>
    <main>
      {content()}
    </main>
  </div>
);

FlowRouter.route('/', {
  name: 'home',
  action() {
    mount(MainLayout, {
      content: () => <App/>,
    });
  },
});

const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

FlowRouter.route('/about', {
  name: 'about',
  async action() {
    const About = React.lazy(() => import('/imports/ui/About.jsx').then(module => {
      return wait(1000).then(() => module);
    }).then(module => ({ default: module.About })));

    mount(MainLayout, {
      content: () => (
        <React.Suspense fallback={<div>Loading...</div>}>
          <About/>
        </React.Suspense>
      ),
    });
  },
});