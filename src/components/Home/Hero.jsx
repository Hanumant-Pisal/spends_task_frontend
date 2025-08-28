
import axios from "axios";
import React, { useState } from "react";

const Hero = () => {
  const [values, setValues] = useState({
    Title: "",
    Amount: "",
    Category: "",
    Date: "",
  });

  const change = (e) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
  };

  const submit = async () => {
    try {
      if (!values.Title || !values.Amount || !values.Category || !values.Date) {
        alert("All fields are required");
        return;
      }

      const response = await axios.post(
        "http://localhost:1000/api/v1/add-spends",
        values
      );

      alert(response.data.message);
      setValues({ Title: "", Amount: "", Category: "", Date: "" }); 
    } catch (error) {
      console.log(error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="text-white flex items-center justify-center">
      <div className="bg-zinc-800 mt-20 w-[60vh] rounded flex flex-col items-center gap-6">
        <h1 className="flex items-center justify-center mt-4 font-bold">
          Add Spends
        </h1>

        <div className="flex flex-col">
          <label>Title</label>
          <input
            type="text"
            className="border border-white w-80 text-black px-2"
            name="Title"
            value={values.Title}
            onChange={change}
          />
        </div>

        <div className="flex flex-col">
          <label>Amount</label>
          <input
            type="number"
            className="border border-white w-80 text-black px-2"
            name="Amount"
            value={values.Amount}
            onChange={change}
          />
        </div>

        <div className="flex flex-col">
          <label>Category</label>
          <select
            className="text-black bg-white w-80 px-2"
            name="Category"
            value={values.Category}
            onChange={change}
          >
            <option value="">Select a category</option>
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Shopping">Shopping</option>
            <option value="Others">Others</option>
          </select>
        </div>

        <div className="flex flex-col">
          <label>Date</label>
          <input
            type="date"
            className="border border-white w-80 text-black px-2"
            name="Date"
            value={values.Date}
            onChange={change}
          />
        </div>

        <div className="flex items-center justify-center mt-6">
          <button
            onClick={submit}
            className="bg-blue-500 w-40 flex items-center justify-center mb-4 px-2 py-1 rounded hover:text-black hover:bg-white transition-all duration-300 cursor-pointer"
          >
            Add Spends
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;






























// import axios from 'axios';
// import React from 'react';
// import { useState } from 'react';

// const Hero = () => {

//     const [values, setValues] = useState({Title:"",Amount:"",Category:"", Date:""});

//     const change = (e)=>{
//         const {name,value} = e.target;

//         setValues({...values, [name]:value})
//     }

//    const submit = async() =>{
    
//     try {

//       if(!values.Title && !values.Amount && !values.Category && !values.Date){
//       alert("All field required")
//     }
//     else{

      
//       const response = await axios.post("http://localhost:1000/api/v1/add-spends",values)

//      alert(response.data.message)

      
//     }}

//     catch(error){
//         console.log(error)
//       }





// return (
//         <div className='text-white flex items-center justify-center '>


//             <div className=' bg-zinc-800 mt-20 w-[60vh] rounded flex flex-col items-center gap-6 '>
//                 <h1 className='flex items-center justify-center mt-4 font-bold'>Add Spends</h1>


//                 <div className='flex flex-col'>
//                     <label htmlFor="" >Title</label>
//                     <input type="text" className='border border-white w-80' name={values.Title} onChange={change} />

//                 </div>

//                 <div className='flex flex-col'>
//                     <label htmlFor="" >Amount</label>
//                     <input type="text" className='border border-white w-80' name={values.Amount} onChange={change}/>

//                 </div>

//                 <div className='flex flex-col'>
//                     <label htmlFor=""  >Category</label>
//                     <select name="" id="" className='text-black bg-white w-80'value={values.Category} onChange={change} >
//                         <option value="">
//                             Food
//                         </option>

//                         <option value="">
//                           Travel
//                         </option>

//                         <option value="">
//                             Shopping
//                         </option>

//                         <option value="">others</option>
//                     </select>
                    

//                 </div>

//                 <div className='flex flex-col'>
//                     <label htmlFor="" >Date</label>
//                     <input type="date" className='border border-white w-80' name={values.Date}/>

//                 </div>


//                 <div className='flex items-center justify-center mt-6'>
//                     <div className='bg-blue-500 w-40  flex items-center justify-center mb-4 px-2 py-1 rounded hover:text-black hover:bg-white transition-all duration-300 cursor-pointer'>
//                         <button onClick={submit}>Add Spends</button>
//                     </div>
//                 </div>




//             </div>




//         </div>
//     );
//    }}

// export default Hero;
