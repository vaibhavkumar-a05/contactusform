import React from "react"
import "./Contact.css"
import Swal from 'sweetalert2'

export default function Contact(){
    const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "a6402940-efb6-486c-bf06-ca2fc2e9764f");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    if (res.success) {
      Swal.fire({
  title: "Success",
  text: "Message sent successfully",
  icon: "success"
});

    }
  };
    return(
            <section className="contact">
      <form action="" onSubmit={onSubmit}>
        <h2>Contact Form</h2>
        <div className="input-box">
          <label>Full Name</label>
          <input type="text" className="field" placeholder="Enter Your Name" name="name" required />
        </div>
        <div className="input-box">
          <label>Email address</label>
          <input type="email" className="field" placeholder="Enter Your E-mail" name="email" required />
        </div>
        <div className="input-box">
          <label>Your Message</label>
          <textarea name="message" id="" className="field message" placeholder="Enter Your Message" required />
        </div>
        <button type="submit">Send Message</button>
      </form>
    </section>
    
  )
}