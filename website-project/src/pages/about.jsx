import myself from "../assets/profilephoto.jpg";
import {
  House,
  MapPinHouse,
  Cake,
  UtensilsCrossed,
  Coffee,
  EighthNotes,
} from "lucide-react";
import Clock from "../components/clock";
import WeatherReport from "../components/weather";

const iconSize = 45;

export default function About() {
  return (
    <main id="about-page">
      <section className="intro">
        <div id="intro-text">
          <h1>Nice to meet you!</h1>
          <h1>はじめまして！</h1>
          <p>
            My name is Brandon and I am a 23-year-old Japanese-American. I am
            originally from California, and currently live in Japan.
          </p>
        </div>
        <div id="intro-img">
          <img src={myself} alt="Picture of myself" />
        </div>
      </section>

      <section className="basic-info">
        <h2>Facts About Me</h2>
        <div id="basic-info-container">
          <div className="about-card">
            <House size={iconSize} color="#2727db" />
            <h3>Hometown</h3>
            <p>Newport Beach, California, USA</p>
          </div>

          <div className="about-card">
            <MapPinHouse size={iconSize} color="#2727db" />
            <h3>Current Residence</h3>
            <p>Ogaki-shi, Gifu-ken, Japan</p>
          </div>

          <div className="about-card">
            <Cake size={iconSize} color="#2727db" />
            <h3>Birthday</h3>
            <p>May 2003</p>
          </div>

          <div className="about-card">
            <UtensilsCrossed size={iconSize} color="#2727db" />
            <h3>Favorite Food</h3>
            <p>Charcuterie Board</p>
          </div>

          <div className="about-card">
            <Coffee size={iconSize} color="#2727db" />
            <h3>Favorite Beverage</h3>
            <p>Expresso Latte</p>
          </div>

          <div className="about-card">
            <EighthNotes size={iconSize} color="#2727db" />
            <h3>Favorite Music</h3>
            <p>Electronic Jazz</p>
          </div>
        </div>
      </section>
      <aside id="about-sidebar">
        <h2>Current Time in Japan:</h2>
        <Clock />
      </aside>

      <section id="weather">
        <h2>Current Weather in Gifu, Japan</h2>
        <WeatherReport />
      </section>
    </main>
  );
}
