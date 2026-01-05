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

    const emailOnChangeHandler = (e) => {
      setEmail(e.target.value)
    }

  return (
    <div className="login">
      <div className="holder">
        <h1 className="text-white">{ page ? 'Sign In' : 'Register'}</h1>
        <br/>
        <form>
          <input className="form-control" 
          value={email} 
          onChange={emailOnChangeHandler} 
          type="email" 
          placeholder="Email"/>
        { !emailValid && <p className="text-danger">Email is invalid/blank</p> }
          <input 
          className="form-control" 
          value={password} 
          onChange={(e)=>setPassword(e.target.value)} 
          type="password" 
          placeholder="Password"/>
        { !passwordValid && <p className="text-danger">Password is invalid/blank</p> }
          <button className="btn btn-danger w-100" onClick={ctaClickHandler}>
            { page ? 'Sign In' : 'Register'}
          </button>
          <br/>
          {
            page && <div className="form-check">
            <input className="form-check-input" type="checkbox" value="" id="flexCheckDefault" />
            <label className="form-check-label text-white" htmlFor="flexCheckDefault">
              Remember Me
            </label>
          </div>
          }
        </form>
        <br/>
        <br/>
        { isUserExist && <p className="text-danger">User does not exist | Go for Signup</p> }
        { isEmailUsed && <p className="text-danger">Email already in use | Go for Sing In</p> }
        <div className="login-form-other">
          <div className="login-signup-now">
            { page ? 'New to Netflix' : 'Existing User'} &nbsp;
            <Link className=" " to={page ? '/register' : '/login'}>
            { page ? 'Sing up now' : 'Sign In'}
            </Link>.
          </div>
        </div>
      </div>
      <div className="shadow"></div>
      <img className="concord-img vlv-creative" src="https://assets.nflxext.com/ffe/siteui/vlv3/6e32b96a-d4be-4e44-a19b-1bd2d2279b51/ee068656-14b9-4821-89b4-53b4937d9f1c/IN-en-20220516-popsignuptwoweeks-perspective_alpha_website_small.jpg" srcset="https://assets.nflxext.com/ffe/siteui/vlv3/6e32b96a-d4be-4e44-a19b-1bd2d2279b51/ee068656-14b9-4821-89b4-53b4937d9f1c/IN-en-20220516-popsignuptwoweeks-perspective_alpha_website_small.jpg 1000w, https://assets.nflxext.com/ffe/siteui/vlv3/6e32b96a-d4be-4e44-a19b-1bd2d2279b51/ee068656-14b9-4821-89b4-53b4937d9f1c/IN-en-20220516-popsignuptwoweeks-perspective_alpha_website_medium.jpg 1500w, https://assets.nflxext.com/ffe/siteui/vlv3/6e32b96a-d4be-4e44-a19b-1bd2d2279b51/ee068656-14b9-4821-89b4-53b4937d9f1c/IN-en-20220516-popsignuptwoweeks-perspective_alpha_website_large.jpg 1800w" alt=""></img>
    </div>
  )
}

export default Login;