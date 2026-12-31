import emailjs from "@emailjs/browser";
import { useState, type FormEvent } from "react";
import { links } from "../content";
import { Heading } from "./Heading";
import { Signature } from "./Signature";

// EmailJS identifiers are public by design; they only allow sending through this template.
const SERVICE = "service_me9qvzg";
const TEMPLATE = "template_ppeap4f";
const PUBLIC_KEY = "yir1l3NsvIrwzr2Nv";

type Status = "idle" | "sending" | "sent" | "failed";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    setStatus("sending");
    try {
      await emailjs.sendForm(SERVICE, TEMPLATE, form, { publicKey: PUBLIC_KEY });
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <section className="contact band" id="contact">
      <Heading>Write to me</Heading>
      <div className="contact-grid">
        <form onSubmit={send}>
          <label htmlFor="name">Your name</label>
          <input id="name" name="from_name" autoComplete="name" required />
          <label htmlFor="email">Your email</label>
          <input id="email" name="from_email" type="email" autoComplete="email" required />
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows={5} required />
          <button className="button" type="submit">{status === "sending" ? "Sending…" : "Send message"}</button>
          <p role="status">
            {status === "sent" && "Sent. Thank you, I'll reply by email."}
            {status === "failed" && <>That didn't send. Your message is still here, or email me at <a href={`mailto:${links.email}`}>{links.email}</a>.</>}
          </p>
        </form>
        <div className="contact-side">
          <Signature width={17} />
          <ul>
            <li><a href={`mailto:${links.email}`}>{links.email}</a></li>
            <li><a href={`tel:${links.phone}`}>+880 1784 065359</a></li>
            <li><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a href={links.github} target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a href={links.resume} target="_blank" rel="noreferrer">Résumé (PDF)</a></li>
          </ul>
          <p>Uttara, Dhaka, Bangladesh</p>
        </div>
      </div>
    </section>
  );
}
