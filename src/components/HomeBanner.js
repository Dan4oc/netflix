import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const HomeBanner = () => {
  const navigate = useNavigate();

  const t = {
    en: {
      title: "Unlimited movies, TV shows and more.",
      subtitle: "Watch anywhere. Cancel anytime.",
      text: "Ready to watch? Enter your email to create or restart your membership.",
      email: "Email Address",
      btn: "Get Started",
},
    de: {
      title: "Unbegrenzte Filme, Serien und mehr.",
      subtitle: "Überall ansehen. Jederzeit kündigen.",
      text: "Bereit zum Ansehen? Gib deine E-Mail-Adresse ein, um deine Mitgliedschaft zu starten oder fortzusetzen.",
      email: "E-Mail-Adresse",
      btn: "Loslegen",
  },
};

const [lang, setLang] = useState(() => localStorage.getItem("lang") || "en");


useEffect(() => {
const onLangChanged = () => setLang(localStorage.getItem("lang") || "en");
window.addEventListener("lang-changed", onLangChanged);


return () => window.removeEventListener("lang-changed", onLangChanged);
}, []);

 return (

 <div className="home-banner">
      <div className="our-story">
        <h1 className="our-story-card-title" data-uia="hero-title">{t[lang].title}</h1>
        <h2 className="our-story-card-subtitle" data-uia="our-story-card-subtitle">{t[lang].subtitle}</h2>
        <p className="email-form-title">{t[lang].text}</p>
        <div className="input-group">
          <input type="text" className="form-control" placeholder={t[lang].email} />
          <button className="input-group-button btn-danger text-white" onClick={() => navigate("/login")}
            >
            {t[lang].btn}
            </button>
        </div>
      </div>

      <div className="shadow"></div>
      <img 
      className="concord-img vlv-creative" 
      src="https://assets.nflxext.com/ffe/siteui/vlv3/6e32b96a-d4be-4e44-a19b-1bd2d2279b51/ee068656-14b9-4821-89b4-53b4937d9f1c/IN-en-20220516-popsignuptwoweeks-perspective_alpha_website_small.jpg"  
      alt=""></img>
    
    </div>
    );
    };

    export default HomeBanner;