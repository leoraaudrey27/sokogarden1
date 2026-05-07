import './App.css';
import "bootstrap/dist/css/bootstrap.min.css";
import {BrowserRouter, Route, Routes, Link} from "react-router-dom";
import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproduct from './components/Addproduct';
import Makepayment from './components/Makepayment';
import Getproducts from './components/Getproducts';

function App() {
  return (
    <BrowserRouter>
     <div className="App">
      <header className="App-header">
       <h1> Sokogarden - Buy & Sell </h1>
      </header>
      <br/>

       {/* navigation links or buttons */}
      <nav>
        <Link to = "/"className='p-2 btn btn-dark text-light'>Home</Link> | {" "}
        <Link to = "/signup" className='p-2 btn btn-dark text-light'>Sign Up</Link> | {" "}
        <Link to = "/signin" className='p-2 btn btn-dark text-light' >Sign In</Link> | {" "}
        <Link to = "/addproduct" className='p-2 btn btn-dark text-light'>Add Product</Link> {" "}
      </nav>


      {/* Routes */}
      <Routes>
        {/* Home - getproduct element */}
        <Route path = '/' element = {<Getproducts/>}/>

        {/* /-symbolizes the default page or first page or component loaded when the app is launched */}
        <Route path = '/signup' element = {<Signup/>}/>
        <Route path = '/signin' element = {<Signin/>}/>
        <Route path = '/addproduct' element = {<Addproduct/>}/>
        <Route path = '/makepayment' element= {<Makepayment/>}/>
      </Routes>





    </div>
    </BrowserRouter>
  );
};

export default App;
