import "../Css/Hero.css";

const Hero = (props) => {
  return (
    <main className={props.className}>
      <h1>{props.title}</h1>
      <p>{props.subtitle}</p>
    </main>
  );
};

export default Hero;