import { useEffect, useState } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '@/service/firebaseConfig';
import { Link } from 'react-router-dom';
import Header from '@/components/custom/Header';

function MyTrips() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (user) GetUserTrips();
    else setLoading(false);
  }, []);

  const GetUserTrips = async () => {
    const q = query(
      collection(db, 'AiTrips'),
      where('userEmail', '==', user.email)
    );
    const snapshot = await getDocs(q);
    const list = [];
    snapshot.forEach((d) => list.push(d.data()));
    list.sort((a, b) => Number(b.id) - Number(a.id));
    setTrips(list);
    setLoading(false);
  };

  return (
    <div>
      <Header />
      <div className='p-10 md:px-20 lg:px-44 xl:px-56'>
        <h2 className='font-bold text-3xl mb-6'>My Trips</h2>

        {!user && <p className='text-gray-500'>Please sign in to see your trips.</p>}
        {user && loading && <p className='text-gray-500'>Loading your trips...</p>}
        {user && !loading && trips.length === 0 && (
          <p className='text-gray-500'>You haven't generated any trips yet.</p>
        )}

        <div className='grid grid-cols-2 md:grid-cols-3 gap-5'>
          {trips.map((trip, index) => (
            <Link key={index} to={'/view-trip/' + trip.id}>
              <div className='rounded-xl border border-gray-200 hover:scale-105 hover:shadow-2xl transition-all cursor-pointer'>
                <img
                  src='/banner.jpg'
                  alt='trip'
                  className='rounded-t-xl h-[150px] w-full object-cover'
                />
                <div className='p-3 flex flex-col gap-1'>
                  <h3 className='font-bold text-lg'>{trip.userSelection?.location}</h3>
                  <p className='text-gray-600 text-sm'>📅 {trip.userSelection?.noOfDays} Days</p>
                  <p className='text-gray-600 text-sm'>💰 {trip.userSelection?.budget} budget</p>
                  <p className='text-gray-600 text-sm'>🥂 {trip.userSelection?.traveler}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MyTrips;