import React from 'react';
import { useState } from 'react';
import NorthEastRoundedIcon from '@mui/icons-material/NorthEastRounded';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';

const emptyForm = { name: '', game: '', message: '' };

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const update = event => setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  const submit = event => { event.preventDefault(); setSubmitted(true); };

  return (
    <section className="section contact-section" id="contact">
      <div className="contact-intro">
        <div className="section-kicker"><span /> YOUR TURN TO PICK</div>
        <h2>Know a game<br />we should <span className="gradient-text">get lost in?</span></h2>
        <p>Send a little signal from your corner of the universe. Indie gems and oddball adventures especially welcome.</p>
        <div className="contact-orbit" aria-hidden="true"><StarRoundedIcon /></div>
      </div>
      <form className="suggest-form" onSubmit={submit}>
        <div className="form-top"><span>INCOMING TRANSMISSION</span><span>âŒ &nbsp; OPEN CHANNEL</span></div>
        {submitted ? (
          <div className="success-message">
            <StarRoundedIcon className="success-star" /><h3>Signal received.</h3><p>Thanks, {form.name}. Weâ€™ll add {form.game} to the radar.</p>
            <button type="button" className="text-link" onClick={() => { setSubmitted(false); setForm(emptyForm); }}>SEND ANOTHER SIGNAL â†—</button>
          </div>
        ) : (
          <>
            <label htmlFor="name">YOUR NAME <span>*</span></label>
            <input id="name" name="name" placeholder="What should we call you?" value={form.name} onChange={update} required maxLength="80" />
            <label htmlFor="game">THE GAME <span>*</span></label>
            <input id="game" name="game" placeholder="Title of your next obsession" value={form.game} onChange={update} required maxLength="120" />
            <label htmlFor="message">WHY THIS ONE? <span className="optional">OPTIONAL</span></label>
            <textarea id="message" name="message" placeholder="Give us the short versionâ€¦" rows="3" value={form.message} onChange={update} maxLength="600" />
            <button className="button button-lilac submit-button" type="submit">Send your signal <SendRoundedIcon /><NorthEastRoundedIcon className="button-arrow" /></button>
            <p className="form-note">JUST A LOCAL DEMO FOR NOW. HOOK UP A FORM BACKEND TO RECEIVE SUGGESTIONS.</p>
          </>
        )}
      </form>
    </section>
  );
}

