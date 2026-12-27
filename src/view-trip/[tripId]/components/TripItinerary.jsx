import { useEffect, useState } from 'react';
import { GetPlaceDetails, PHOTO_REF_URL } from '@/service/GlobalApi';

function PlacePhotoImg({ placeName }) {
  const [photoUrl, setPhotoUrl] = useState(null);

  useEffect(() => {
    if (placeName) fetchPhoto();
  }, [placeName]);

  const fetchPhoto = async () => {
    try {
      const res = await GetPlaceDetails({ textQuery: placeName });
      const photoName = res.data.places[0]?.photos[0]?.name;
      if (photoName) {
        const url = PHOTO_REF_URL.replace('{NAME}', photoName);
        setPhotoUrl(url);
      }
    } catch (e) {
      console.log('error', e);
    }
  };

  return photoUrl ? (
    <img src={photoUrl} alt='place' className='rounded-t-xl h-[130px] w-full object-cover' />
  ) : (
    <PlacePhotoImg placeName={place.placeName} />
  );
}


function TripItinerary({ trip }) {
  if (!trip || !trip.tripData) return null;

  const data = trip.tripData[0];
  const itinerary = data?.itinerary || [];

  if (!Array.isArray(itinerary)) return null;

  return (
    <div className='my-8'>
      <h2 className='font-bold text-xl mb-5'>🗺️ Places To Visit</h2>

      {itinerary.map((dayObj, index) => (
        <div key={index} className='mb-8'>
          <h3 className='font-bold text-lg mb-4'>Day {dayObj.day}</h3>

          <div className='grid grid-cols-2 md:grid-cols-3 gap-5'>
            {Array.isArray(dayObj.plan) && dayObj.plan.map((place, i) => (
              <a key={i} href={"https://www.google.com/maps/search/?api=1&query=" + place.placeName} target='_blank' rel='noreferrer'>
              <div key={i} className='rounded-xl border border-gray-200 hover:scale-105 hover:shadow-2xl transition-all cursor-pointer'>
                <div className='bg-gray-200 rounded-t-xl h-[130px] w-full flex items-center justify-center'>
                  
                </div>
                <div className='p-3 flex flex-col gap-1'>
                  <h4 className='font-bold text-m'>{place.placeName}</h4>
                  <p className='text-gray-700 text-xs line-clamp-3'>{place.placeDetails}</p>
                  <p className='text-green-600 text-xs'>🎟️ {place.ticketPricing}</p>
                  <p className='text-orange-500 text-xs'>🕐 {place.bestTimeToVisit}</p>
                  <p className='text-gray-700 text-xs'>⏱️ {place.timeToTravel}</p>
                </div>
              </div>
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default TripItinerary;