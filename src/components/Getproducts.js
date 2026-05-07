import "bootstrap/dist/css/bootstrap.min.css";//styling UI
import {useNavigate} from "react-router-dom"; //navigation
import axios from "axios";// backend access
import { useState, useEffect } from "react"; //state management
const Getproducts = () => {
    //iitialis the hooks
    const [products, setProducts] = useState ([]); //initial state of the product is an empty array
    const[loading,setLoading]= useState("");
    const[error, setError]= useState("");



    //hook for navigation
    const navigate = useNavigate (); //used to specify the next page to display when anevent is triggered



    //specify the location of our image
    const img_url = "https://audrey1.alwaysdata.net/static/images/"

    // a function to assist in fetching the products
    const getproducts = async () => {
        //update the status to be loadin the products
        setLoading("Please wait, we are retrieving the product..");
        //handle the exceptions 
        try {
           const response =  await axios.get("https://audrey1.alwaysdata.net/api/get_product_details");
            setProducts(response.data)
            //update the loading to..
            setLoading("");
        } catch (error) {
            setLoading("");
            setError("The was an Error!"); 
        }
    };

    // useEffect hooks - tis hook assists in ensuring our function that is getproducts function only runs once
    //it ensures the function(get products) is only excecuted after the component i.e get product had finished loading
    //call the get product function
    useEffect (() => {
        getproducts()
    }, []);//empty array ensures the function only runs once when the component finishes loading

    return(
        <div className="row ">
            <h1 className="p-2 m-5">Available Products</h1>
            {/* bind the status messages */}

            <h5 className="text-primary">{loading}</h5>
            <h5 className="text-danger">{error}</h5>
            {/* map the column in this row to ensue it recreates severally to hold the products */}
            {products.map((product) => (
                <div className="col-md-3 justify-content-center mb-4" key={product.id}>
                    {/* card for each product with equal size */}
                    <div className="card shadow card-margin">
                            {/*image  */}
                            <img src={img_url + product.product_photo} alt={product.product_name} 
                            className="product_img mt-4"/>
 

                            {/* card body */}
                            <div className="card-body">
                                <h5 className="mt-2">{product.product_name}</h5>
                                <p className="text-muted">{product.product_description}</p>
                                <p className="text-warning ">Ksh. {product.product_cost}</p>
                                <button className="btn btn-dark mt-2 w-100" onClick= {() => navigate ("/makepayment",{state :{product }})}> Purchase Now</button>
                            </div>
                </div>
            </div>
            ))}
        </div>

    );
};

export default Getproducts;