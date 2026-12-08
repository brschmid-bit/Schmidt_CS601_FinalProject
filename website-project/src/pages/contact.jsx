import { useEffect } from "react";
import validateContact from "./js/contactValidate.js";

export default function Contact() {
  useEffect(() => {
    return validateContact();
  }, []);

  return (
    <div className="contact">
      <h1 id="contact-heading">Contact Me</h1>
      <form className="info-form" id="contact-form">
        {/* Form Style Inspired from Assignment 1 */}
        <div className="first-name-entry">
          <label for="first-name"> First Name:</label>
          <input type="text" className="inputbox" id="first-name" />
          <span id="first-name-error" className="error"></span>
        </div>

        <div className="last-name-entry">
          <label for="last-name">Last Name:</label>
          <input type="text" className="inputbox" id="last-name" />
          <span id="last-name-error" className="error"></span>
        </div>

        <div className="email-entry">
          <label for="email">Email:</label>
          <input type="email" className="inputbox" id="email" />
          <span id="email-error" className="error"></span>
        </div>

        <div className="text-entry">
          <label for="inquiry">Please type your message:</label>
          <textarea className="textbox" id="inquiry"></textarea>
          <span id="inquiry-error" className="error"></span>
        </div>

        <div className="submit">
          <button className="submit-button" type="button" id="btn">
            Submit Info
          </button>
        </div>
      </form>
    </div>
  );
}
