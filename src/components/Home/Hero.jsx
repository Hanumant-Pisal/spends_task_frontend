import React from 'react';
import { useState } from 'react';

const Hero = () => {

    const [values, setValues] = useState({Title:"",Amount:"",Category:"", Date:""});

    const change = (e)=>{
        const {name,value} = e.target;

        setValues({...values, [name]:value})
    }

   const submit = async() =>{
    try {

      if(!values.Title && !values.Amount && !values.Category && !values.Date){
      alert("All field required")
    }
    else{

      
      const response = await axios.post("http://localhost:1000/api/add-spends",values)

     console.log(response)

      
    }}

    catch{
        console.log(error)
      }





return (
        <div className='text-white flex items-center justify-center '>


            <div className=' bg-zinc-800 mt-20 w-[60vh] rounded flex flex-col items-center gap-6 '>
                <h1 className='flex items-center justify-center mt-4 font-bold'>Add Spends</h1>


                <div className='flex flex-col'>
                    <label htmlFor="" >Title</label>
                    <input type="text" className='border border-white w-80' name={values.Title} onChange={change} />

                </div>

                <div className='flex flex-col'>
                    <label htmlFor="" >Amount</label>
                    <input type="text" className='border border-white w-80' name={values.Amount}/>

                </div>

                <div className='flex flex-col'>
                    <label htmlFor=""  >Category</label>
                    <select name="" id="" className='text-black bg-white w-80' name={values.Category}>
                        <option value="">
                            Food
                        </option>

                        <option value="">
                          Travel
                        </option>

                        <option value="">
                            Shopping
                        </option>

                        <option value="">others</option>
                    </select>
                    

                </div>

                <div className='flex flex-col'>
                    <label htmlFor="" >Date</label>
                    <input type="date" className='border border-white w-80' name={values.Date}/>

                </div>


                <div className='flex items-center justify-center mt-6'>
                    <div className='bg-blue-500 w-40  flex items-center justify-center mb-4 px-2 py-1 rounded hover:text-black hover:bg-white transition-all duration-300 cursor-pointer'>
                        <button className=' ' onClick={submit}>Add Spends</button>
                    </div>
                </div>




            </div>




        </div>
    );
}

export default Hero;
