import React from 'react'
import image from '../images/img1.jpg'
import { useForm } from 'react-hook-form';
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { BsTwitterX } from "react-icons/bs";
import { FiInstagram } from "react-icons/fi";
import { FaFacebook } from "react-icons/fa";

const Home = () => {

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

  const onsubmit = (data) => {
    console.log(data)
  }

  const style = {
    background: 'linear-gradient(to right top, lightblue, whitesmoke)'
  }

  return (
    <>
      <main className='pt-[10vh]' style={style}>
        <div className="flex justify-center items-center h-[90vh] ">
          <div className="text-center">
            <h1 className='text-8xl font-bold text-blue-600 leading-24'>Web development</h1>
            <p className='text-blue-600 max-w-xl text-center m-auto'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi, culpa ullam? Quibusdam saepe voluptatum laboriosam?</p>
            <button className='px-10 py-2 border border-blue-600 text-blue-600 font-bold rounded-lg text-center hover:text-white hover:bg-blue-600 mt-3' style={{ transition: "ease-in 0.5s" }}>Learn more</button>
          </div>
        </div>
      </main>

      <section className='bg-blue-400 h-[100vh] flex justify-center items-center space-x-20'>
        <img className='border border-blue-500' src={image} alt="" />
        <div className="text-center">
          <h2 className='text-5xl font-semibold '>Web development</h2>
          <p className='max-w-xl'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum, quos soluta nam repellendus reprehenderit laborum excepturi est ullam eos voluptas nesciunt odit assumenda laboriosam repellat dicta non suscipit atque totam? Ipsa architecto fugiat laborum ullam corrupti, omnis illum sit iure?</p>
        </div>
      </section>

      <section className='bg-blue-400 h-[60vh] flex justify-center items-center space-x-40 pb-20'>
        <div className="bg-blue-800 px-20 py-7 rounded-lg leading-8 hover:scale-105" style={{ transition: 'ease-in-out 0.5s' }}>
          <h2 className='text-2xl text-center'>Reach us</h2>
          <p>support@havilah.com</p>
          <p> +1 (555) 123-4567 </p>
          <p>10, teddy ikeloha Str</p>
        </div>
        <form onSubmit={handleSubmit(onsubmit)} className='border border-white px-10 pb-10 pt-5 rounded-lg bg-blue-500 hover:scale-105' style={{ transition: 'ease-in-out 0.5s' }}>
          <div className='space-y-2 mt-10'>

            <div className='flex flex-col'>
              <label className='text-sm'>Name</label>
              <input type="text"
                {...register("name")}
                placeholder='enter your name'
                className='w-96 px-2 py-1 text-sm border-white border outline-none rounded-sm placeholder:text-gray-100'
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
                className='w-96 px-2 py-1 text-sm border-white border outline-none rounded-sm placeholder:text-gray-100'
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
                className='w-96 px-2 py-1 text-sm border-white border outline-none rounded-sm placeholder:text-gray-100'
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
                className='w-96 px-2 py-1 text-sm border-white border outline-none rounded-sm placeholder:text-gray-100'
              />
              {
                errors?.email && <p className='text-red-500'>*{errors.email.message}</p>
              }
            </div>
          </div>


          <input type="submit" className='text-white px-6 mt-6 py-2 text-xl font-bold bg-green-500 rounded-sm  w-[100%] ' />

        </form>
      </section>
<div className="">
    <li>Home</li>
    <li>Home</li>
    <li>Home</li>

</div>
      <section className="bg-white h-[80vh] flex justify-center items-center flex-col space-y-10">
        <h2 className="text-5xl font-semibold text-blue-600">Careers</h2>
        <p className="max-w-2xl text-center text-gray-700">
          Join our passionate team of developers, designers, and innovators dedicated to
          building high-quality digital experiences. We’re always looking for creative minds
          ready to make an impact.
        </p>

        <div className="grid grid-cols-3 gap-10 px-20">
          <div className="bg-blue-100 px-6 py-6 rounded-lg shadow hover:scale-107 transition duration-700">
            <h3 className="text-xl font-bold text-blue-700">Frontend Developer</h3>
            <p className="text-gray-600 mt-2">Create engaging interfaces with React and Tailwind CSS.</p>
          </div>
          <div className="bg-blue-100 px-6 py-6 rounded-lg shadow hover:scale-107 transition duration-700">
            <h3 className="text-xl font-bold text-blue-700">Backend Developer</h3>
            <p className="text-gray-600 mt-2">Build reliable APIs using Node.js and Express.</p>
          </div>
          <div className="bg-blue-100 px-6 py-6 rounded-lg shadow hover:scale-107 transition duration-700">
            <h3 className="text-xl font-bold text-blue-700">UI/UX Designer</h3>
            <p className="text-gray-600 mt-2">Design clean and intuitive user experiences.</p>
          </div>
        </div>

        <button className="px-10 py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition">
          Apply Now
        </button>
      </section>


      <footer className='bg-blue-950 h-[45vh]'>
        <div className="flex justify-center pt-10 space-x-20 border-b-2 w-5/6 m-auto pb-10">
          <div className="">
            <h3 className="text-4xl capitalize ">Web designing</h3>
            <p className='max-w-xl leading-6.5 mt-1'>Web design is the process of creating visually appealing, user-friendly, and functional websites for online use.</p>
          </div>
          <div className="">
            <h3 className='text-xl font-semibold'>Quick links</h3>
            <ul>
              <li>Home</li>
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>
          <div className="">
            <ul>
              <li> <h3 className='font-semibold text-xl'>Contact Us</h3> </li>
              <li> <p>Email: support@havilah.com</p> </li>
              <li> <p>Phone: +123 456 7890</p> </li>
              <li>
                <div className="flex mt-1 space-x-1.5">
                  <BsTwitterX className='text-4xl border border-white p-1 rounded-[50%]' />
                  <FiInstagram className='text-4xl border border-white p-1 rounded-[50%]' />
                  <FaFacebook className='text-4xl border border-white p-1 rounded-[50%]' />
                </div>
              </li>
            </ul>
          </div>
        </div>
        <p className='text-center mt-15'>© 2025 Web Designing. All rights reserved.</p>
      </footer>
    </>
  )
}

export default Home