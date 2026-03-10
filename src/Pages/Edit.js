

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
function EditeProduct(){
    const [title, setTitle] = useState(``);
    const [price, setPrice] = useState(0);
    const {productId} = useParams();


      const editForm = (e) =>{
        e.preventDefault();
        const data= {
            title,
            price
        }
        fetch(`http://localhost:9000/products/${productId}`, {
            method: "PUT",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
        .then((res) => {
            if (res.ok) {
              return res.json();
            } else {
              throw new Error(`PUT request failed with status ${res.status}`);
            }
          })
          .then((updatedData) => {
            console.log("Product updated successfully:", updatedData);
            // Handle successful update, e.g., redirect or display a success message
          })
          .catch((error) => {
            console.error("Error:", error);
            // Handle errors gracefully, e.g., display an error message to the user
          });
      }

    return(
        <>
            <h1>Edit Page</h1>
            <form onSubmit={editForm}>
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
    )
}


export default EditeProduct;