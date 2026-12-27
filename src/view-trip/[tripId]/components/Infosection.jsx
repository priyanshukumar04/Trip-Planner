import React from 'react'


function Infosection({ trip }) {
     // Guard: don't render until trip data is loaded
  if (!trip || !trip.userSelection) {
    return (
      <div className='flex items-center justify-center h-40'>
        <p className='text-gray-400 text-lg'>Loading trip details...</p>
      </div>
    );
  }
  return (
    <div>
      <img 
        src="/banner.jpg" 
        alt="Trip Banner"
        className='h-[340px] w-full object-cover rounded-xl'
      />
      <div className='my-5 flex flex-col gap-2'>
        <h2 className='font-bold text-2xl'>{trip.userSelection.location}</h2>
        <div className='flex gap-5'>
          <h2 className='p-1 px-3 bg-gray-200 rounded-full text-gray-500 text-xs md:text-md'>
            📅 {trip.userSelection.noOfDays} Days
          </h2>
          <h2 className='p-1 px-3 bg-gray-200 rounded-full text-gray-500 text-xs md:text-md'>
            💰 {trip.userSelection.budget} Budget
          </h2>
          <h2 className='p-1 px-3 bg-gray-200 rounded-full text-gray-500 text-xs md:text-md'>
            🥂 No. of Travellers: {trip.userSelection.traveler}
          </h2>
        </div>
      </div>
    </div>
  )
}

export default Infosection