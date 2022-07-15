import { useEffect } from 'react';
import { BrowserRouter, Link, Routes, Route } from 'react-router-dom';

import SignIn from './pages/Auth/signin'
import SignUp from './pages/Auth/signup'
import Home from './pages/Home'
import Settings from './pages/settings'
import EmailVerification from "./pages/Others/email-verfication";
import SecondaryEmailVerification  from "./pages/Others/secondary-email-verification";


function App() {
  return (
    <BrowserRouter>
      {/* <nav style={style}>
        <Link to="/">Home</Link>
        <Link to="/signup">Settings Page</Link><br/>
      </nav> */}
      <Routes>
        <Route path="/" element={<SignIn/>}/>
        <Route path="/register" element={<SignUp/>}/>
        <Route path="/Home" element={<Home/>}/>
        <Route path="/settings" element={<Settings/>}/>
        <Route path="/email-verification/:emailId/:code" element={<EmailVerification />} />
        <Route path="/secondary-email-verification/:emailId/:code" element={<SecondaryEmailVerification />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;