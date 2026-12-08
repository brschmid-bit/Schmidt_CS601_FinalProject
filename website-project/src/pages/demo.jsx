import starInfo from "../models/stardata.json";
import CreateSky from "../components/sky";

export default function Demo() {
  return (
    <body id="demo-page">
      <section id="star-demo">
        <div id="demo-sky">
          <div id="title-demo">
            <h1 id="star-heading1">Starry Sky Display</h1>
            <h2 id="star-heading2">
              A demonstration using CSS, SVG, and React.
            </h2>
          </div>

          <CreateSky stars={starInfo} />
        </div>
      </section>
    </body>
  );
}
