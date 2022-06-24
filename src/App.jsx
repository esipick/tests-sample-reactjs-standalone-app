import { useEffect } from 'react';
import { BrowserRouter, Link, Routes, Route } from 'react-router-dom';

import SignIn from './pages/Auth/signin'
import SignUp from './pages/Auth/signup'


function App() {

  /**
   * During development we can still access the base path at `/`
   * And this hook will make sure that we land on the base `/app`
   * path which will mount our App as usual.
   * In production, Phoenix makes sure that the `/app` route is
   * always mounted within the first request.
   * */
  useEffect(() => {
    if (window.location.pathname === '/') {
      window.location.replace('/app');
    }
  }, []);

  return (
    <BrowserRouter basename="app">
      {/* <nav style={style}>
        <Link to="/">Home</Link>
        <Link to="/signup">Settings Page</Link><br/>
      </nav> */}
      <Routes>
        <Route path="/" element={<SignIn/>}/>
        <Route path="signup" element={<SignUp/>}/>
      </Routes>
    </BrowserRouter>
  );
}
export default App;