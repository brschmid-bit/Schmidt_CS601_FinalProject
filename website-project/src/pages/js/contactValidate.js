// Pre-Validation for Contact Form
//This was coded before I migrated website to React, so traditional DOM manipulation is used

//For this version of form validation I used event listeners to validate input as user enters it for instant feedback
//In order for submission to process, no active errors can be displayed in DOM
//Preset functions are used to return customized error(s) depending on field(s) that have issues

export default function validateContact() {
  console.log("TEST");

  const form = document.getElementById("contact-form");
  const heading = document.getElementById("contact-heading");

  const firstName = document.getElementById("first-name");
  const lastName = document.getElementById("last-name");
  const email = document.getElementById("email");
  const inquiry = document.getElementById("inquiry");

  const firstDisplay = document.getElementById("first-name-error");
  const lastDisplay = document.getElementById("last-name-error");
  const emailDisplay = document.getElementById("email-error");
  const inquiryDisplay = document.getElementById("inquiry-error");

  const btn = document.getElementById("btn");

  //Function inspired from HW1 validion check
  function chkName(type, input) {
    const entry = input.value;
    //Now checks for all valid letters instead of just english letters
    //Source for unicode class escape: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Unicode_character_class_escape
    //Source for whitespace check: https://www.geeksforgeeks.org/javascript/javascript-program-to-check-if-a-string-contains-any-whitespace-characters/
    if (entry.length < 2 || !/\p{Letter}/gu.test(entry) || /\s/.test(entry)) {
      return `${type} name must be at least 2 letters (No Spaces).`;
    } else {
      return "";
    }
  }

  //Inspired from HW1 Validation Check
  function chkEmail(input) {
    if (input.value === "") {
      return "Please enter a Email Address";
    } else if (!input.checkValidity()) {
      return `'${input.value}' is not a valid Email Address`;
    } else {
      return "";
    }
  }

  //Ensures text box is at least 75 characters
  //Includes live countdown feature to show remaining characters that need to be input
  function chkText(input) {
    const txtval = input.value;
    const minlength = 20;
    let count = txtval.length;

    if (count < minlength) {
      return `Please enter at least ${minlength - count} more characters.`;
    } else {
      return "";
    }
  }

  //Verifies first name when input is detected
  firstName.addEventListener("input", () => {
    firstDisplay.innerHTML = `${chkName("First", firstName)}`;
  });

  //Verifies last name when input is detected
  lastName.addEventListener("input", () => {
    lastDisplay.innerHTML = `${chkName("Last", lastName)}`;
  });

  //Verifies email when input is detected
  email.addEventListener("input", () => {
    emailDisplay.innerHTML = `${chkEmail(email)}`;
  });

  inquiry.addEventListener("input", () => {
    inquiryDisplay.innerHTML = `${chkText(inquiry)}`;
  });

  //Referenced Module 2 HW and Notes for fetch

  //Code that will send pre-validated form data to SheetsDB API
  const apiUrl = "https://sheetdb.io/api/v1/9tws0rrirqn6y";

  //Sends user's contact form data to API (SheetsDB API)
  //For API sending instructions and the following code I used the SheetsDB guide:
  //https://sheetdb.io/use-cases/submit-to-google-sheets-with-html-form

  //I also referenced this source for sending JSON in post:
  //https://reqlab.dev/guides/send-json-in-post-request/

  async function sendData({ first, last, email, message }) {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        data: [{ id: "INCREMENT", first, last, email, message }],
      }),
    });

    return response.json();
  }

  btn.addEventListener("click", async (submit) => {
    submit.preventDefault();

    //Manually displays all errors (Used in case user tries to submit blank form without filling any fields)
    firstDisplay.innerHTML = `${chkName("First", firstName)}`;
    lastDisplay.innerHTML = `${chkName("Last", lastName)}`;
    emailDisplay.innerHTML = `${chkEmail(email)}`;
    inquiryDisplay.innerHTML = `${chkText(inquiry)}`;

    //All possible error messages that can display
    const currentDisplay = [
      firstDisplay,
      lastDisplay,
      emailDisplay,
      inquiryDisplay,
    ];

    //Only Submits if no error messages displayed
    if (!currentDisplay.every((displayMsg) => displayMsg.innerHTML === "")) {
      return;
    } else {
      //Submits data after validation passed
      const firstVal = firstName.value;
      const lastVal = lastName.value;
      const emailVal = email.value;
      const messageVal = inquiry.value;

      await sendData({
        first: firstVal,
        last: lastVal,
        email: emailVal,
        message: messageVal,
      });

      //Successful submission hides form and uses DOM modification to make h1 display success msg
      form.style.visibility = "hidden";
      heading.innerHTML = "Submitted! Thank you for your message.";
    }
  });
}
