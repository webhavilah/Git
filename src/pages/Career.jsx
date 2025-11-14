import React from 'react'

const Career = () => {
  return (
    <div>
      <section className="bg-white h-[100vh] flex justify-center items-center flex-col space-y-10">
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
      </section>   <div className=""></div>

    </div>
  )
}

export default Career