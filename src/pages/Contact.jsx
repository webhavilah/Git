import React from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const Contact = () => {
  const schema = yup
  .object()
  .shape({
    name: yup.string().required("name is required"),
    address: yup.string().required("address is required"),
    phonenumber: yup.string().required("phone number is required"),
    email: yup.string().required("email is required"),
  })
  .required();
const { register, handleSubmit, formState: { errors } } = useForm({
  resolver: yupResolver(schema),
});
  return (
    <div>
           <section className='bg-blue-400 h-[100vh] flex justify-center items-center space-x-40 pb-20 pt-[15vh]'>
        <div className="bg-blue-800 px-20 py-7 rounded-lg leading-8 hover:scale-105" style={{transition: 'ease-in-out 0.5s'}}>
            <h2 className='text-2xl text-center'>Reach us</h2>
            <p>support@havilah.com</p>
            <p> +1 (555) 123-4567 </p>
            <p>10, teddy ikeloha Str</p>
        </div>
        <form onSubmit={handleSubmit(onsubmit)} className='border border-white px-10 pb-10 pt-5 rounded-lg bg-blue-500 hover:scale-105' style={{transition: 'ease-in-out 0.5s'}}>
          <div className='space-y-2 mt-10'>

            <div className='flex flex-col'>
              <label className='text-sm'>Name</label>
              <input type="text"
                {...register("name")}
                placeholder='enter your name'
                className='w-96 px-2 py-1 text-sm border-gray-700 border-2 outline-none rounded-sm'
              />
              {
                errors?.name && <p className='text-red-500'>*{errors.name.message}</p>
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
                errors?.address && <p className='text-red-500'>*{errors.address.message}</p>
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
                errors?.phonenumber && <p className='text-red-500'>*{errors.phonenumber.message}</p>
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
                errors?.email && <p className='text-red-500'>*{errors.email.message}</p>
              }
            </div>


            {
              errors?.password && <p className='text-red-500'>*{errors.password.message}</p>
            }
          </div>


          <input type="submit" className='text-white px-6 mt-3 py-2 text-sm font-bold bg-green-500 rounded-sm w-[100%]' />

        </form>
      </section>
    </div>
  )
}

export default Contact