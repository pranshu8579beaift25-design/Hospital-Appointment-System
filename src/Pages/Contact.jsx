import "./Contact.css"

function Contact(){
    return(
        <section className= "contact-page">
            <div className="contact-name">

                <div className="info-Content">
                    <h1>Contact Us</h1>

                    <p>For your every querry or assistance pleease contact us. We 'd love to hear from you. </p>
                </div>
            </div>
            
            <div className="hero-sec">
                <div className="sec-one">
                    <h2>Get In Touch</h2>

                    <div className="info-box">
                        <h3>📍 Address</h3>
                        <p>XYZ, Bengaluru, India</p>
                    </div>

                    <div className="info-box">
                        <h3>📞 Phone</h3>
                        <p>+91 98765 43210</p>
                    </div>

                    <div className="info-box">
                        <h3>📧 Email</h3>
                        <p>support@medibook.com</p>
                    </div>

                    <div className="info-box">
                        <h3>🕒 Working Hours</h3>
                        <p>Monday - Saturday</p>
                        <p>9:00 AM - 5:00 PM</p>
                    </div>

                </div>

                <form className="contact-form">
                    <h2>Send us a Message</h2>

                    <input type="text" placeholder="Enter your Name" required />

                    <input type="email" placeholder="Enter your Email" required/>

                    <input type="text" placeholder="Subject" required/>

                    <textarea rows="5" placeholder="Write your message...." required/>

                    <button type="submit">Send Message</button>
                </form>


                
            </div>
        </section>
    )
}
export default Contact