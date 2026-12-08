import CreateStar from "./star";

//This function creates a sky of stars using SVG
//Stars are generated according to values passed CreateStar from JSON file

export default function CreateSky({ stars }) {
  return (
    <svg
      className="star-layer"
      width="100%"
      height="100%"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      {/* Passes data from JSON file into CreateStar in order to create stars on SVG layer */}
      {stars.map((stars) => (
        <CreateStar stardata={stars} key={stars.seed} />
      ))}
    </svg>
  );
}
