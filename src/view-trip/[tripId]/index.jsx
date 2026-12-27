import { db } from '@/service/firebaseConfig'
import { doc, getDoc } from 'firebase/firestore';
import React, { use, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { toast } from 'sonner';
import Infosection from './components/Infosection'
import HotelCard from './components/HotelCard'
import TripItinerary from './components/TripItinerary'

function ViewTrip() {
  const {tripId}=useParams();
  const [trip,setTrip]=useState(null);

  useEffect( ()=>{
    tripId&&GetTripData();
  },[tripId])
   
  const GetTripData=async()=>{
    const docRef=doc(db,'AiTrips',tripId);
    const docSnap=await getDoc(docRef);
    if(docSnap.exists()){
      console.log("Document:",docSnap.data());
      console.log("tripData:", docSnap.data().tripData);
      setTrip(docSnap.data());
    }
    else{
      console.log("No such document");
      toast('no trip found');
    }
  }
  return (
    <div className='p-10 md:px-20 lg:px-44 xl:px-56'> 
      {/*information section*/}
     <Infosection trip={trip}/>
       <HotelCard trip={trip} />
      <TripItinerary trip={trip} />
       </div>
  )
}

export default ViewTrip