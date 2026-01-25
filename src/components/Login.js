import { useNavigate, Link, useLocation } from "react-router-dom";
import {initializeApp } from 'firebase/app';
import { getAuth, 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
 } from "firebase/auth";
import { firebaseConfig }  from './firebaseConfig.js'
import { useState, useEffect } from "react";

const Login = () => {
  const app = initializeApp(firebaseConfig);
  const navigate = useNavigate();
  const location = useLocation();
  const page = location.pathname === '/login' ? true:false;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [ isUserExist, setUserExist ] = useState(false);
  const [emailValid, setEmailValid] = useState(true);
  const [passwordValid, setPasswordValid] = useState(true);

  const auth = getAuth(app);
  const validation = (fieldName, value) => {
    const v = (value || "").trim();

    switch (fieldName) {
      case 'email':
          return /^[\w.-]+@([\w-]+\.)+[\w-]{2,}$/i.test(v);
        case "password":
         return v.length >= 6;
        default:
         return false; 
    }
  };

  const [lang, setLang] = useState(() => localStorage.getItem("lang") || "en");

   const t = {
      en: {
      signIn: "Sign In",
      register: "Register",
      email: "Email",
      password: "Password",
      rememberMe: "Remember Me",
      emailInvalid: "Email is invalid/blank",
      passwordInvalid: "Password is invalid/blank",
      userNotExist: "User does not exist | Go for Signup",
      emailInUse: "Email already in use | Go for Sign In",
      newToNetflix: "New to Netflix",
      existingUser: "Existing User",
      signUpNow: "Sign up now",
      },
      de: {
      signIn: "Anmelden",
      register: "Registrieren",
      email: "E-Mail",
      password: "Passwort",
      rememberMe: "Angemeldet bleiben",
      emailInvalid: "E-Mail ist ungültig/leer",
      passwordInvalid: "Passwort ist ungültig/leer",
      userNotExist: "Benutzer existiert nicht | Bitte registrieren",
      emailInUse: "E-Mail bereits vergeben | Bitte anmelden",
      newToNetflix: "Neu bei Netflix",
      existingUser: "Bereits ein Konto",
      signUpNow: "Jetzt registrieren",
      },
     };

  const [ isEmailUsed, setIsEmailUsed] = useState(false);
  const ctaClickHandler = (e) => {
    e.preventDefault();

    if(!validation('email', email)  || !validation('password', password)){
      setEmailValid(validation('email', email));
      setPasswordValid(validation('password', password));
      return;
    }

    if(page){
    signInWithEmailAndPassword(auth, email, password)
    .then( auth => {
      if(auth){
        navigate ('/dashboard');
      }
    })
    .catch( error => setUserExist(true));
    // user-not-found
   }else{
    createUserWithEmailAndPassword(auth, email, password)
    .then(
      auth => {
        if(auth){
          navigate('/dashboard')

        }
      })
    .catch( error => setIsEmailUsed(true));
   }
  }

  useEffect(()=> {
    setUserExist(false);
    setIsEmailUsed(false);
  }, [location]);

    

  useEffect(() => {
const onLangChanged = () => setLang(localStorage.getItem("lang") || "en");
window.addEventListener("lang-changed", onLangChanged);


return () => {
window.removeEventListener("lang-changed", onLangChanged);
};
}, []);

    const emailOnChangeHandler = (e) => {
      setEmail(e.target.value)
    }

  return (
    <div className="login">
      <div className="holder">
        <h1 className="text-white">{page ? t[lang].signIn : t[lang].register}</h1>
        <br/>
        <form>
          <input className="form-control" 
          value={email} 
          onChange={emailOnChangeHandler} 
          type="email" 
          placeholder={t[lang].email}/>
        { !emailValid && <p className="text-danger">{t[lang].emailInvalid}</p> }
          <input 
          className="form-control" 
          value={password} 
          onChange={(e)=>setPassword(e.target.value)} 
          type="password" 
          placeholder={t[lang].password}/>
        { !passwordValid && <p className="text-danger">{t[lang].passwordInvalid}</p> }
          <button className="btn btn-danger w-100" onClick={ctaClickHandler}>
            {page ? t[lang].signIn : t[lang].register}
          </button>
          <br/>
          {
            page && <div className="form-check">
            <input className="form-check-input" type="checkbox" value="" id="flexCheckDefault" />
            <label className="form-check-label text-white" htmlFor="flexCheckDefault">
              {t[lang].rememberMe}
            </label>
          </div>
          }
        </form>
        <br/>
        <br/>
        { isUserExist && <p className="text-danger">{t[lang].userNotExist}</p> }
        { isEmailUsed && <p className="text-danger">{t[lang].emailInUse}</p> }
        <div className="login-form-other">
          <div className="login-signup-now">
            {page ? t[lang].newToNetflix : t[lang].existingUser} &nbsp;
            <Link className=" " to={page ? '/register' : '/login'}>
            {page ? t[lang].signUpNow : t[lang].signIn}
            </Link>.
          </div>
        </div>
      </div>
      <div className="shadow"></div>
      <img className="concord-img vlv-creative" src="https://assets.nflxext.com/ffe/siteui/vlv3/6e32b96a-d4be-4e44-a19b-1bd2d2279b51/ee068656-14b9-4821-89b4-53b4937d9f1c/IN-en-20220516-popsignuptwoweeks-perspective_alpha_website_small.jpg" srcSet="https://assets.nflxext.com/ffe/siteui/vlv3/6e32b96a-d4be-4e44-a19b-1bd2d2279b51/ee068656-14b9-4821-89b4-53b4937d9f1c/IN-en-20220516-popsignuptwoweeks-perspective_alpha_website_small.jpg 1000w, https://assets.nflxext.com/ffe/siteui/vlv3/6e32b96a-d4be-4e44-a19b-1bd2d2279b51/ee068656-14b9-4821-89b4-53b4937d9f1c/IN-en-20220516-popsignuptwoweeks-perspective_alpha_website_medium.jpg 1500w, https://assets.nflxext.com/ffe/siteui/vlv3/6e32b96a-d4be-4e44-a19b-1bd2d2279b51/ee068656-14b9-4821-89b4-53b4937d9f1c/IN-en-20220516-popsignuptwoweeks-perspective_alpha_website_large.jpg 1800w" alt=""></img>
    </div>
  )
}

export default Login;