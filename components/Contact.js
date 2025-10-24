'use client';
import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="mt-16 mb-12">
      <h3 className="text-3xl font-bold text-white mb-4">Contact</h3>

      {!submitted ? (
        <form className="grid md:grid-cols-2 gap-4" onSubmit={(e)=>{e.preventDefault(); setSubmitted(true);}}>
          <input required name="name" placeholder="Your name" className="p-3 rounded-xl card" />
          <input required name="email" placeholder="Email" className="p-3 rounded-xl card" />
          <textarea required name="message" placeholder="Message" className="p-3 rounded-xl card md:col-span-2 h-36"></textarea>
          <button type="submit" className="md:col-span-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white">Send Message</button>
        </form>
      ) : (
        <div className="card rounded-xl p-6">
          <p className="text-white">Thanks — I’ll get back to you soon!</p>
        </div>
      )}
    </section>
  );
}
