import "./App.css";
import Navbar from "./Components/NavBar";
import Button from "./Components/Button";
import Hero from "./Components/Hero";
import Input from "./Components/Input";
import Card from "./components/Card";
import Footer from "./Components/Footer";

function App() {
  return (
    <div className="App-Container">
      <header>
        <Navbar logo="simi Collection" className="navbar" />
        <div>
          <Button text="Login" className="btn" />
          <Button text="Sign up" className="btn" />
        </div>
      </header>
      <hero className="HeroContainer">
        <Hero
          title="Welcome to simi Collection"
          subtitle="Your best collection center"
        />
        <Input placeholder="Enter your name" className="input" />
        <Input placeholder="Enter your Surname" className="input" />
      </hero>
      <div className="Hero-image">
        <div className="Hero-left">
          <Card
            image="https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
            title="Headphones"
          />
        </div>
        <div className="Hero-right">
          <Card
            image="https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
            title="Laptop"
          />
        </div>
      </div>

      <Footer className="footer" copyright="© 2026 My Website" />
    </div>
  );
}

export default App;
