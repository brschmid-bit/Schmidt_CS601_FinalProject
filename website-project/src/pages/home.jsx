import { Link } from "react-router-dom";
import { Hand } from "lucide-react";
import avatarIcon from "../assets/AvatarIcon.png";
import graduationIcon from "../assets/GraduationIcon.png";
import gearIcon from "../assets/GearIcon.png";
import contactIcon from "../assets/EnvelopeIcon.png";

export default function Home() {
  return (
    <body>
      <main id="home-card-container">
        <div id="greeting" className="home-card">
          <Hand size="150" />
          <h1 className="card-title">Welcome to my website!</h1>
          <p className="card-info">
            My name is Brandon and I am a aspiring developer.
          </p>
        </div>

        <div id="about" className="home-card">
          <img src={avatarIcon} />
          <h2 className="card-title">More About Me</h2>
          <p className="card-info">I am currently living in Japan...</p>
          <Link to="/about">Read More</Link>
        </div>

        <div id="background" className="home-card">
          <img src={graduationIcon} />
          <h2 className="card-title">Background</h2>
          <p className="card-info">
            I am a recent UCSD graduate who is currently pursuing a degree in
            Software Development at BU
          </p>
          <Link to="/experience">Experience</Link>
        </div>

        <div id="skillset" className="home-card">
          <img src={gearIcon} />
          <h2 className="card-title">My skillset</h2>
          <ul className="card-info">
            <li>
              <i class="devicon-html5-plain-wordmark colored"></i> HTML5
            </li>
            <li>
              <i class="devicon-css-plain colored"></i> CSS
            </li>
            <li>
              <i class="devicon-javascript-plain colored"></i> JavaScript
            </li>
            <li>
              <i class="devicon-react-original colored"></i> React
            </li>
          </ul>
          <Link to="/demo">See Demo</Link>
        </div>

        <div id="contact" className="home-card">
          <img src={contactIcon} />
          <h2 className="card-title">Get in touch</h2>
          <p className="card-info">
            Any inquiries, questions or project ideas?
          </p>
          <Link to="/contact">Contact Me</Link>
        </div>
      </main>
    </body>
  );
}
