const translations = {
  en: {
    title: "Ginny & Georgia",
    play: "Play",
    myList: "My List",
    desc:
    "Angsty and awkward fifteen year old Ginny Miller often feels more mature than her thirty year old mother, the irresistible and dynamic Georgia Miller..."
    },
  de: {
    title: "Ginny & Georgia", 
    play: "Abspielen",
    myList: "Meine Liste",
    desc:
    "Die launische, etwas unbeholfene 15-jährige Ginny Miller fühlt sich oft reifer als ihre 30-jährige Mutter, die unwiderstehliche und dynamische Georgia Miller..."
    }
 };


const Banner = ({ lang = "en" }) => {
const t = translations[lang] || translations.en;


return (
  <div className="banner">
  <div className="banner__contents">
  <h1 className="banner__title">{t.title}</h1>


  <div className="banner__buttons">
  <button className="banner__button">{t.play}</button>
  <button className="banner__button">{t.myList}</button>
  </div>


<h1 className="banner__description">{t.desc}</h1>
</div>
<div className="banner--fadeBottom"></div>
</div>
);
};


export default Banner;