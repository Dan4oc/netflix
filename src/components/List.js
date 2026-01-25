import { useEffect, useState } from "react";
import { fetchData } from "../api/api";


const titles = {
en: {
originals: "Netflix Originals",
trending: "Trending Now",
now_playing: "Now Playing",
popular: "Popular",
top_rated: "Top Rated",
upcoming: "Upcoming",
},
de: {
originals: "Netflix-Originale",
trending: "Aktuell beliebt",
now_playing: "Jetzt ansehen",
popular: "Beliebt",
top_rated: "Bestbewertet",
upcoming: "Demnächst",
},
};


const List = ({ lang = "en", titleKey, param }) => {
const [list, setList] = useState([]);


useEffect(() => {
if (!param) return;
fetchData(param).then((res) => setList(res.data.results));
}, [param]);


const title =
(titles[lang] && titles[lang][titleKey]) ||
(titles.en[titleKey] || "");


return (
<div className="list">
<div className="row">
<h2 className="text-white title">{title}</h2>


<div className="col-xs">
<div className="row__posters">
{list.map((item) => (
<img
key={item.id}
className="row__poster row__posterLarge"
src={"https://image.tmdb.org/t/p/original" + item.poster_path}
alt={item.title || item.name || "poster"}
/>
))}
</div>
</div>
</div>
</div>
);
};


export default List;