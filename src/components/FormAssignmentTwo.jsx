import React from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const FormAssignmentTwo = () => {

    const schema = yup
    .object()
    .shape({
      firstname: yup.string().required("first name is required"),
      lastname: yup.string().required("last name is required"),
      address: yup.string().required("address is required"),
      phonenumber: yup.string().required("phone number is required"),
    })
    .required();
    const {register, handleSubmit, formState: { errors } } = useForm({
      resolver: yupResolver(schema),
    }) ;

    const onsubmit = (data)=>{ 
      const firstname = data.firstname;
      const lastname = data.lastname;
      const address = data.address;
      const phonenumber = data.phonenumber;

        const name = `${firstname} ${lastname}`
        // const name = firstname + " "+ lastname;

        const payload = {name, address, phonenumber}

        console.log(payload)

    }

  return (
    <>
         <form className='h-screen flex justify-start items-center flex-col' onSubmit={handleSubmit(onsubmit)}>
          <div className='space-y-2 mt-10'>

            <div className='flex flex-col'>
              <label className='text-sm'>First name</label>
              <input type="text" 
                {...register("firstname")}
                placeholder='enter your first name'
                className='w-96 px-2 py-1 text-sm border-gray-700 border-2 outline-none rounded-sm'
              />
              {
                errors?.firstname && <p className='text-blue-500'>*{errors.firstname.message}</p>
              }
            </div>

            <div className='flex flex-col'>
              <label className='text-sm'>Last name</label>
              <input type="text" 
                {...register("lastname")}
                placeholder='enter your last name'
                className='w-96 px-2 py-1 text-sm border-gray-700 border-2 outline-none rounded-sm'
              />
              {
                errors?.lastname && <p className='text-blue-500'>*{errors.lastname.message}</p>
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
            </div>

            <input type="submit" className='text-white px-6 mt-3 py-2 text-sm font-bold bg-green-500 rounded-sm' />


         </form>
    </>
  )
}

export default FormAssignmentTwo