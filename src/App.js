import React, { useEffect, useState } from "react";
import './App.scss';
import Header from './components/Header';
import HomeBanner from "./components/HomeBanner";
import Login from "./components/Login";
import Banner from "./components/Banner";
import List from "./components/List";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {

  const [lang, setLang] = useState(() => localStorage.getItem("lang") || "en");


useEffect(() => {
const onLangChanged = () => setLang(localStorage.getItem("lang") || "en");
window.addEventListener("lang-changed", onLangChanged);
return () => window.removeEventListener("lang-changed", onLangChanged);
}, []);

  return (
    <BrowserRouter>
    <React.Fragment>
        <Routes>
          <Route path="/" element={
            <React.Fragment>
            <Header/>
            <HomeBanner/>
            </React.Fragment>
          }/>
          <Route 
          path="/dashboard"
          element={
           <>
               <Header lang={lang} />
               <Banner lang={lang} />
               <List lang={lang} titleKey="originals" param="originals" />
              <List lang={lang} titleKey="trending" param="trending" />
              <List lang={lang} titleKey="now_playing" param="now_playing" />
              <List lang={lang} titleKey="popular" param="popular" />
              <List lang={lang} titleKey="top_rated" param="top_rated" />
              <List lang={lang} titleKey="upcoming" param="upcoming" />
             </>}
              />
          <Route path="/login" element={
            <React.Fragment>
              <Header lang={lang} />
              <Login/>
            </React.Fragment>
          }/>
          <Route path="/register" element={
            <React.Fragment>
              <Header lang={lang} />
              <Login/>
            </React.Fragment>
          }/>
          
        </Routes>
    </React.Fragment>
    </BrowserRouter>
  );
}

export default App;
