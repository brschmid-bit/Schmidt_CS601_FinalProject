import { useEffect, useState } from "react";

export default function Clock() {
  //I initially installed a live clock component during development, but later uninstalled it and decided to manually make my own clock component
  //This current clock component was inplimented without using any third party packages

  //For assistance with coding this component, I used the following video:
  //https://www.youtube.com/watch?v=Vz4uwGYGl0E

  //Uses date object
  const [clock, setClock] = useState(new Date());

  useEffect(() => {
    // Updates every second
    const updateTime = setInterval(() => {
      setClock(new Date());
    }, 1000);

    //Clock only runs for lifetime of component
    return () => clearInterval(updateTime);
  }, []);

  //Time Display
  const displayTime = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Tokyo",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(clock);

  //Date Display
  const displayDate = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Tokyo",
    dateStyle: "long",
  }).format(clock);

  return (
    <div id="clock">
      <h3>{displayTime}</h3>
      <p>{displayDate}</p>
    </div>
  );
}
