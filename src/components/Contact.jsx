import { useRef, useState } from 'react';
import { contact, links } from '../data.js';

function CopyRow({ label, shown, value }) {
  const [label2, setLabel] = useState('Copy');
  const textRef = useRef(null);

  function reset() {
    setTimeout(() => setLabel('Copy'), 1600);
  }

  function fallback() {
    const range = document.createRange();
    range.selectNodeContents(textRef.current);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    setLabel('Selected');
    reset();
  }

  function copy() {
    try {
      navigator.clipboard.writeText(value).then(() => {
        setLabel('Copied');
        reset();
      }, fallback);
    } catch (e) {
      fallback();
    }
  }

  return (
    <div className="c-row">
      <span className="k">{label}</span>
      <span className="v" ref={textRef}>{shown}</span>
      <button className="copy" type="button" onClick={copy}>{label2}</button>
    </div>
  );
}

function LinkRow({ label, text, href }) {
  return (
    <a className="c-row c-link" href={href} target="_blank" rel="noopener noreferrer">
      <span className="k">{label}</span>
      <span className="v">{text}</span>
      <span className="arr" aria-hidden="true">↗</span>
    </a>
  );
}

export default function Contact() {
  return (
    <section id="contact">
      <div className="contact">
        <div>
          <h2>{contact.heading}</h2>
          <p>{contact.text}</p>
        </div>
        <div className="c-list">
          <CopyRow label="Email" shown={contact.email} value={contact.email} />
          <CopyRow label="Phone" shown={contact.phone} value={contact.phoneCopy} />
          <div className="c-row">
            <span className="k">Location</span>
            <span className="v">{contact.location}</span>
          </div>
          <LinkRow label="GitHub" text="View my code" href={links.github} />
          <LinkRow label="LinkedIn" text="Nishit Patel" href={links.linkedin} />
        </div>
      </div>
    </section>
  );
}
