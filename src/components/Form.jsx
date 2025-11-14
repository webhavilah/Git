import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from "@hookform/resolvers/yup";
import { IoMdEye } from "react-icons/io";
import { IoMdEyeOff } from "react-icons/io";
import * as yup from "yup";
const Form = () => {
  const [passwordType, setpasswordType] = useState("password")

  const schema = yup
    .object()
    .shape({
      name: yup.string().required("name is required"),
      age: yup.number().required("age is required"),
      address: yup.string().required("address is required"),
      phonenumber: yup.string().required("phone number is required"),
      email: yup.string().required("email is required"),
      username: yup.string().required("username is required"),
      password: yup.string().required().min(4, "password must be at least 4 characters").max(12, "password must not exceed 12 characters"), 
    })
    .required();
    const {register, handleSubmit, formState: { errors } } = useForm({
      resolver: yupResolver(schema),
    }) ;

    const onsubmit = (data)=>{ 
      // console.log("data", data)
      const number = data.phonenumber;
      const email = data.email;
      const name = data.name;
      const age = data.age;
      const address = data.address;
      const password = data.password;
      const username = data.username;

      const contact = {number, email}
      console.log(contact)

      const payload = { contact, name, age, address, password, username }

      console.log(payload.contact.email)
    }

    const passwordReveal = (e) =>{
      e.preventDefault()
        if(passwordType === "password"){
          setpasswordType("text")
        }
        else{
          setpasswordType("password")
        }
        
    }

  return (
    <div>
        
        <form className='h-screen flex justify-start items-center flex-col' onSubmit={handleSubmit(onsubmit)}>
          <div className='space-y-2 mt-10'>

            <div className='flex flex-col'>
              <label className='text-sm'>Name</label>
              <input type="text" 
                {...register("name")}
                placeholder='enter your name'
                className='w-96 px-2 py-1 text-sm border-gray-700 border-2 outline-none rounded-sm'
              />
              {
                errors?.name && <p className='text-blue-500'>*{errors.name.message}</p>
              }
            </div>

            <div className='flex flex-col'>
              <label className='text-sm'>Age</label>
              <input type="text" 
                {...register("age")}
                placeholder='enter your age'
                className='w-96 px-2 py-1 text-sm border-gray-700 border-2 outline-none rounded-sm'
              />
              {
                errors?.age && <p className='text-blue-500'>*{errors.age.message}</p>
              }
            </div>

            <div className='flex flex-col'>
              <label className='text-sm'>Address</label>
              <input type="text" 
                {...register("address")}
                placeholder='enter your address'
                className='w-96 px-2 py-1 text-sm border-gray-700 border-2 outline-none rounded-sm'
              />
              {
                errors?.address && <p className='text-blue-500'>*{errors.address.message}</p>
              }
            </div>

            <div className='flex flex-col'>
              <label className='text-sm'>Phone Number</label>
              <input type="text" 
                {...register("phonenumber")}
                placeholder='enter your phone number'
                className='w-96 px-2 py-1 text-sm border-gray-700 border-2 outline-none rounded-sm'
              />
              {
                errors?.phonenumber && <p className='text-blue-500'>*{errors.phonenumber.message}</p>
              }
            </div>

            <div className='flex flex-col'>
              <label className='text-sm'>Email</label>
              <input type="text" 
                {...register("email")}
                placeholder='enter your email'
                className='w-96 px-2 py-1 text-sm border-gray-700 border-2 outline-none rounded-sm'
              />
              {
                errors?.email && <p className='text-blue-500'>*{errors.email.message}</p>
              }
            </div>

            <div className='flex flex-col'>
              <label className='text-sm'>Username</label>
              <input type="text" 
                {...register("username")}
                placeholder='enter your username'
                className='w-96 px-2 py-1 text-sm border-gray-700 border-2 outline-none rounded-sm'
              />
              {
                errors?.username && <p className='text-blue-500'>*{errors.username.message}</p>
              }
            </div>

            <div className='flex flex-col'>
              <label className='text-sm'>Password</label>
             <div className='border-gray-700 border-2 w-96 flex justify-between items-center rounded'> 
             <input type={passwordType} 
                {...register("password")}
                placeholder='enter your password'
                className=' px-2 py-2 text-sm  border-none outline-none rounded w-[90%] '
              />
              <button className='border px-3 rounded mr-2' onClick={passwordReveal}> 
                  {
                    passwordType === "text" ? <IoMdEyeOff /> : <IoMdEye /> 
                  }

                  {/* {
                    passwordType === "password" && <IoMdEye /> 
                  }

                  {
                    passwordType === "text" && <IoMdEyeOff />
                  } */}
                  
              </button>
             </div>
              {
                errors?.password && <p className='text-blue-500'>*{errors.password.message}</p>
              }
            </div>

          </div>

              <input type="submit" className='text-white px-6 mt-3 py-2 text-sm font-bold bg-green-500 rounded-sm' />

        </form>

    </div>
  );
};

export default Form