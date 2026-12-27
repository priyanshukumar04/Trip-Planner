import { useEffect, useState } from 'react';
import { GetPlaceDetails, PHOTO_REF_URL } from '@/service/GlobalApi';

function HotelPhotoImg({ hotelName }) {
  const [photoUrl, setPhotoUrl] = useState(null);

  useEffect(() => {
    if (hotelName) fetchPhoto();
  }, [hotelName]);

  const fetchPhoto = async () => {
    try {
      const res = await GetPlaceDetails({ textQuery: hotelName });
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
    <img src={photoUrl} alt='hotel' className='rounded-t-xl h-[150px] w-full object-cover' />
  ) : (
    <HotelPhotoImg hotelName={hotel.hotelName} />
  );
}

function HotelCard({ trip }) {
  if (!trip || !trip.tripData) return null;

  const data = trip.tripData[0];
  const hotels = data?.hotels || [];

  return (
    <div className='my-8'>
      <h2 className='font-bold text-xl mb-5'>🏨 Hotel Recommendations</h2>
      <div className='grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5'>
        {hotels.map((hotel, index) => (
          
           <a key={index}
            href={"https://www.google.com/maps/search/?api=1&query=" + hotel.hotelName + "," + hotel.hotelAddress}
            target='_blank'
            rel='noreferrer'
          >
            <div className='rounded-xl border border-gray-200 hover:scale-105 hover:shadow-2xl transition-all cursor-pointer'>
              <div className='bg-gray-200 rounded-t-xl h-[150px] w-full flex items-center justify-center'>
              
              </div>
              <div className='p-3 flex flex-col gap-1'>
                <h3 className='font-bold text-m'>{hotel.hotelName}</h3>
                <p className='text-gray-700 text-xs'>📍 {hotel.hotelAddress}</p>
                <p className='text-green-600 text-xs font-medium'>💰 {hotel.price}</p>
                <p className='text-yellow-500 text-xs'>⭐ {hotel.rating}</p>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export default HotelCard;