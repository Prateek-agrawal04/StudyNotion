import React from 'react'


const stats = [
  { count: "5K", label: "Active Students" },
  { count: "10+", label: "Mentors" },
  { count: "200+", label: "Courses" },
  { count: "50+", label: "Awards" },
];

const StatsComponent = () => {
  return (
    <section className='bg-richblack-800 py-[90px]'>
      <div className='flex justify-evenly w-[80%] mx-auto'>
        {
          stats.map((stat, index) => (
            <div key={index}>
              <p className='text-richblack-5 text-xl font-bold'>{stat.count}</p>
              <p className='text-richblack-500 text-sm'>{stat.label}</p>
            </div>
          ))
        }
      </div>
    </section>
  )
}

export default StatsComponent
