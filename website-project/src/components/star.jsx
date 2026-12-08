//star component

//The equations for "twinkle" and "wait" function to randomize the star twinkle and delay, I used AI to generate the sine equation
//Provides random yet consistent results (in the same range depending on the "seed" value)

export default function CreateStar({ stardata }) {
  const twinkle = 2 + Math.sin(stardata.seed * 127.1);
  const wait = 2 + Math.sin(stardata.seed * 127.1);
  return (
    <circle
      className="star"
      cx={stardata.x}
      cy={stardata.y}
      r={stardata.radius}
      style={{
        "--twinkle": `${twinkle}s`,
        "--wait": `${wait}s`,
      }}
    />
  );
}
