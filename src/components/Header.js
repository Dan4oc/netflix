import { useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";

const Header = () => {
  const navigate = useNavigate();
  const [lang, setLang] = useState(() => localStorage.getItem("lang") || "en");

  useEffect(() => {
    localStorage.setItem("lang", lang);
    window.dispatchEvent(new Event("lang-changed"));
  }, [lang]);

  const clickHandler = (e) => {
    e.preventDefault();
    navigate ('/login');
  }

  const t = {
    en: { signIn: "Sign in" },
    de: { signIn: "Anmelden" },
  };

 return (
    <header className="topNav">
      <nav className="navbar navbar-expand-md navbar-dark">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            <img 
            className="nav__logo" 
            src="https://www.freepnglogos.com/uploads/netflix-logo-0.png" 
            alt="Netflix Logo" 
            />
          </Link>

          <div className="navbar">
            <form className="d-flex" role="search">
            <select value={lang} onChange={(e) => setLang(e.target.value)}>
              <option value="en">English</option>
              <option value="de">Deutsch</option>
            </select>
            <button className="btn btn-danger" onClick={clickHandler}>{t[lang].signIn}</button>
            </form>
          </div>
        </div>
      </nav>
    </header>
  );
};


export default Header;