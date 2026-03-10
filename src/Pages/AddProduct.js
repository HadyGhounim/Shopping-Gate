import { useState } from "react";

function AddProduct(){

    const [title, setTitle] = useState('');
    const [price, setPrice] = useState(0);



    const formSubmit = (e) => {
        e.preventDefault();

        fetch("http://localhost:9000/products", {
            method: "POST",
            headers: {
                "Content-Type": "Application/json",
            },
            body: JSON.stringify({
                title, 
                price,
            }),
        })
        .then((res) => res.json())
        .then((data) => {
            console.log(data);
        })
        
    }

    return(
        <>
            <h1>Add Product Page</h1>
            <form onSubmit={formSubmit}>
                <div className="mb-3">
                    <label htmlFor="productTitle" className="form-label">Title</label>
                    <input type="text" className="form-control" id="productTitle" placeholder="Product Title" aria-describedby="product title" onChange={(e) => setTitle(e.target.value)}/> 
                </div>
                <div className="mb-3">
                    <label htmlFor="productPrice" className="form-label">Price</label>
                    <input type="number" className="form-control" id="productPrice" placeholder="Product Price" aria-describedby="Product Price" onChange={(e) => setPrice(e.target.value)}/> 
                </div>
                <button type="submit" className="btn btn-primary">Submit</button>
            </form>
        </>
        
    );
}


export default AddProduct;