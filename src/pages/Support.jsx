import { Fragment } from 'react';
import { MESSAGE } from '../site.js';
import { FAQ } from '../faq.js';
import wave from '../assets/mascot-wave.svg';

export default function Support() {
  return (
    <main id="main" className="page">
      <div className="intro">
        <div>
          <h1>Help with Clearline</h1>
          <p>Not here? Tell us your phone model and which level you are on. You need a free GitHub account, and others can read the message.</p>
          <p><a className="button" href={MESSAGE}>Send us a message</a></p>
        </div>
        <img src={wave} alt="" width="170" height="170" />
      </div>
      {FAQ.map(([question, answer]) => (
        <Fragment key={question}>
          <h2>{question}</h2>
          <p>{answer}</p>
        </Fragment>
      ))}
    </main>
  );
}
