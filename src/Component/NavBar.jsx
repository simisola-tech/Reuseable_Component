import "../Css/NavBar.css";

const NavBar = (props) => {
  return (
    <nav>
      <h2 className={props.className}>
        <h2>{props.logo}</h2>
      </h2>
    </nav>
  );
};

export default NavBar;