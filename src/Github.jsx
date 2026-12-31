import React from 'react';
import find from 'lodash/find';
import { GitHubCalendar } from 'react-github-calendar';
import Resume from './resume.json';

const githubProfile = find(Resume.basic.profiles,
    profile => profile.network.toLowerCase() === 'github');
const Github = () => (
  <section className="github section">
    <div className="section-inner">
      <h2 className="heading">My GitHub</h2>
      <GitHubCalendar username={githubProfile.username} />
    </div>
  </section>
);

export default Github;
