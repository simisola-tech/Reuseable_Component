const Footer = (props) => {
  return (
    <footer className={props.className}>
      <p>{props.copyright}</p>
    </footer>
  );
};

export default Footer;