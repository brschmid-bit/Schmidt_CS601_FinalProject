import { BookOpenText, BriefcaseBusiness, BrainCircuit } from "lucide-react";

//Controls size for all icons
const expIconSize = 55;

export default function Experience() {
  return (
    <main id="experience-page">
      <section id="experience-intro">
        <div id="experience-banner">
          <h1>Experience</h1>
          <p>My journey and career so far.</p>
        </div>

        <ul id="experience-navi-list">
          <li>
            <a href="#education">See Education</a>
          </li>
          <li>
            <a href="#experience">See Experience</a>
          </li>
          <li>
            <a href="#skills">My Skills</a>
          </li>
        </ul>
      </section>
      <div className="spacer"></div>
      <section id="education">
        <div className="section-label">
          <h2>Education</h2>
          <BookOpenText size={expIconSize} />
        </div>
        <div className="experience-card-container">
          <div className="experience-card" id="first-education">
            <div className="exp-card-info">
              <h3>University of California, San Diego</h3>
              <p>Bachelor of Science in Pharmacological Chemistry</p>
            </div>
            <div className="dates">
              <p>September 2021 - August 2025</p>
            </div>
          </div>

          <div className="experience-card" id="second-education">
            <div className="exp-card-info">
              <h3>Boston University, Metropolitan College</h3>
              <p>Master of Science in Software Development</p>
            </div>
            <div className="dates">
              <p>In Progress</p>
            </div>
          </div>
        </div>
      </section>
      <div className="spacer"></div>

      <section id="experience">
        <div className="section-label">
          <h2>Previous Work Experience</h2>
          <BriefcaseBusiness size={expIconSize} />
        </div>

        <div className="experience-card-container">
          <div className="experience-card">
            <div className="exp-card-info">
              <h3>House Foods America Corporation</h3>
              <p>Quality Control Technician</p>
              <ul className="duty-list">
                <li>
                  Ensured proper quality control procedures and GMP compliance
                </li>
                <li>Operated laboratory-grade equipment</li>
                <li>Conducted microbiological testing of samples </li>
              </ul>
            </div>
            <div className="dates">
              <p>October 2025 - June 2026</p>
            </div>
          </div>

          <div className="experience-card">
            <div className="exp-card-info">
              <h3>Rite Aid</h3>
              <p>Pharmacy Technician Trainee</p>
              <ul className="duty-list">
                <li>
                  Assisted pharmacists in the preparation and delivery of
                  medications
                </li>
                <li>
                  Adhered to proper protocols and ensured exceptional customer
                  service
                </li>
              </ul>
            </div>
            <div className="dates">
              <p>~ June 2022 - November 2022</p>
            </div>
          </div>
        </div>
      </section>

      <div className="spacer"></div>
      <section id="skills">
        <div className="section-label">
          <h2>Miscellaneous Skills</h2>
          <BrainCircuit size={expIconSize} />
        </div>

        <div id="final-container" className="experience-card-container">
          <div id="equipment-card" className="exp-card-info">
            <h3>Laboratory Skills</h3>
            <p>Equipment I have Used</p>
            <div id="equipment-container">
              <div class="equipment-entry">
                <p>Analytical/Beam Balances</p>
              </div>

              <div class="equipment-entry">
                <p>Analytical/Beam Balance</p>
              </div>

              <div class="equipment-entry">
                <p>Centrifuge</p>
              </div>

              <div class="equipment-entry">
                <p>Gas Chromatograph</p>
              </div>

              <div class="equipment-entry">
                <p>HPLC Chromatograph</p>
              </div>

              <div class="equipment-entry">
                <p>Spectrophotometer</p>
              </div>

              <div class="equipment-entry">
                <p>Sonicator</p>
              </div>

              <div class="equipment-entry">
                <p>Mechanical Pipette</p>
              </div>

              <div class="equipment-entry">
                <p>NMR Spectrometer</p>
              </div>
            </div>
          </div>

          <div id="equipment-card" className="exp-card-info">
            <h3>Technological Skills</h3>
            <p>My current studies</p>
            <div id="equipment-container">
              <div class="equipment-entry">
                <p>Python</p>
              </div>

              <div class="equipment-entry">
                <p>CSS3</p>
              </div>

              <div class="equipment-entry">
                <p>HTML5</p>
              </div>

              <div class="equipment-entry">
                <p>JavaScript</p>
              </div>

              <div class="equipment-entry">
                <p>React</p>
              </div>

              <div class="equipment-entry">
                <p>C++ (Arduino Platforms)</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="spacer"></div>
    </main>
  );
}
