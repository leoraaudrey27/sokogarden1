import "bootstrap/dist/css/bootstrap.min.css";
import {useState} from "react";
import axios from "axios";




const Addproduct = () => {
    //initialise the hooks
    const [product_name, setProductName] = useState ("");
    const [product_description, setProductDescription] = useState ("");
    const [product_cost, setProductCost] = useState ("");
    const [product_image, setProductimage]= useState ([]);
     //hooks for status
     const [loading,setLoading] = useState ("");
     const [error, setError] = useState ("");
     const [success, setSuccess] = useState("");

    //  create a functin to assist i submission
    const submit = async (e) => {
        // prevent the default js actions 
        e.preventDefault();
        // update the status to be loading
        setLoading ("Please wait..");

        // create an object to hold the data user has entered on the form
        const data = new FormData ();
        data.append("product_name", product_name);
        data.append("product_description", product_description);
        data.append("product_cost", product_cost);
        data.append("product_photo", product_image);


        // post extracted data to the backend API
        try {
            const response = await axios.post("https://audrey1.alwaysdata.net/api/add_product", data);
            //update the loading status
            setLoading("");
            //message to help or show the activity was successful
             setSuccess(response.data.success);
            
            
            
            setProductName("");
            setProductDescription("");
            setProductCost("");
            setProductimage("");
        }
        catch(error){
            setError("Failed to Add Product, please try again!")
        }

    }

    return (
        <div className="row justify-content-center mt-3">
            <div className="col-md-6 card shadow p-3 ">
                <h4 className="text-primary">Upload Product</h4>

                <form onSubmit={submit}>
                    {/* bind the status messeges */}

                    <p className="text-primary">{loading}</p>
                    <p className="text-success">{success}</p>
                    <p className="text-danger">{error}</p>



                    <input type ="text"
                    placeholder= "Product name"
                    className="form-control"
                    value = {product_name}
                    onChange={(e) => setProductName(e.target.value)}
                    required
                    />
                    <br/>
            
                    <textarea
                    className=" form-control"
                    placeholder="Describe the Product.."
                    value={product_description}
                    onChange={(e) => setProductDescription(e.target.value)}
                    required
                    
                    />
                    <br/>
                   

                    <input type ="number"
                    placeholder="Cost"
                    className="form-control"
                    value={product_cost}
                    onChange={(e) => setProductCost(e.target.value)}
                    required
                    />
                    <br/>
                    <b>Browse/upload product image</b>
                    < input type = "file"
                    placeholder ="Photo"
                    className="form-control"
                    accept = "images/*"
                    onChange={(e) => setProductimage(e.target.files[0])}
                    required
                    />
                    
                    <br/>


                    <button type= "submit" className="btn btn-primary">Add Product</button>
                </form>

                <br/>
            </div>
            
        </div>
    );
}; 


export default Addproduct;