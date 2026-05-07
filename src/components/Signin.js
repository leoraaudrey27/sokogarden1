import "bootstrap/dist/css/bootstrap.min.css";
import {Link,useNavigate} from "react-router-dom";  //used for navigation
import axios from "axios"; //this is a library that allows access to backend API
import {useState} from "react"; //it is used for state management

 
const Signin = () => {
    
    const[email, setEmail] = useState("");
    const[password, setPassword] = useState("");
    

    // set of hooks to assist in monitoring the sign up process
    
    const[error, setError] = useState("");
    const[loading, setLoading]= useState("");
    const navigation = useNavigate ();   // this hook will assist in moving from one component to the other


    // function to assist data submission to the API
    const submit = async (e) => {
        // prevent entry or defaulf JS actions
        e.preventDefault();
        //update the state to be loading
        setLoading("Please wait as we log you in..");

        // try and catch the exception
        try {
            //put the data hooks in a variable called data
            const data = new FormData();
            
            data.append("email", email);
            data.append("password", password);
            

            // the backend api is contacted to initiate connect and allow the data uplaod to nthe database. Backend gives a response
            //Axios is a module that assists in all this process

            const response = await axios.post("https://audrey1.alwaysdata.net/api/signin", data)

            // after the data has been posted set success message and setLoading to empty string
            setLoading("");
            //check if the user details are found
            if (response.data.user) {
                //navigate to home page -> Get product component
                navigation("/");
            }
            else {setError ("Login Failed")}
             
            
            // set the input fields to be empty
            
            setEmail("");
            setPassword("");
            

        }
        catch (error) {
            setLoading("");
            setError("Login Failed")
        }

    };


    return(
        
    
        <div className="row justify-content-center mt-3 w-100">
            <div className="col-md-7 shadow card p-3">
                {/* THe title of the form */}
                <h3 className="text-primary">Sign In</h3>
            
             <form  onSubmit={submit}>
                    {/* bind the various status messages i.e success, loading,error */}
                    <h5 className="text-primary">{loading}</h5>
                    <h5 className="text-danger">{error}</h5>

                    <input type= "text" 
                    placeholder="Enter Email" 
                    className="form-control" 
                    value={email} 
                    onChange= {(e) => setEmail(e.target.value)}
                    required/>
                    <br/>


                    <input type="password"
                     placeholder="Enter password "
                      className="form-control" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required/>
                    <br/>

                
                <button type= "submit" className="btn btn-primary">Sign In</button>

                
             </form>         
              Don't have an account? <Link to= "/signup">Sign up</Link>
               

            </div>
         </div>
);
};

export default Signin;