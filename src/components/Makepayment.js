import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react"; // used for state managment 
import axios from "axios"; // used to coomunicate with the backend API
import { useLocation } from "react-router-dom"; // used to extract a given product details i.e, product purchased



const Makepayment = () => {
    // extract the product details (product to be purchased)
    const {product} = useLocation().state || {};

    //hook to hold the phone number
    const [phone, setPhone] = useState("");
    const [message, setMessage] = useState("");

    // function to assist submitting the phone number to the API
    const submit = async (e) => {
        // prevent the default js actions
        e.preventDefault()
        //uplosd the status of thr message
        setMessage("Please wait as we process..")

        // extract te phone number from the phone
        const data = new FormData();
        data.append("phone", phone);
        data.append("amount", product.product_cost);


        //post the data to the API
        const response = await axios.post("https://audrey1.alwaysdata.net/api/mpesa_payment",data);

        setMessage("Please complete the payment on your phone")
    }

    return(
        <div>
            <h1 className="p-2 text-center text-success">LIPA NA M-PESA</h1>
            <p>Product Name : {product.product_name}</p>
            <p>Product Cost {product.product_cost}</p>

            {/* the form where the user inputs their phone number */}
            <form onSubmit= {submit}>
                <input type = "text" 
                placeholder="Enter your Phone number.." 
                value ={phone}
                onChange={(e) => setPhone(e.target.value)}
                />
                <br/>
                <br/>

                <button className="btn btn-dark">Make Payment</button>
            </form>
        </div>
    )
};


export default Makepayment;