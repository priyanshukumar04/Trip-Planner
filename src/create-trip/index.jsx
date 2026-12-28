import React, { useState } from 'react';
import AsyncSelect from 'react-select/async';
import { toast } from 'sonner';
import { Toaster } from '@/components/ui/sonner';
import { chatSession } from '../service/AImodel';
import { useActionData, useNavigate } from 'react-router-dom';
import { FcGoogle } from "react-icons/fc";
import { doc, setDoc } from 'firebase/firestore';
import { db } from '@/service/firebaseConfig';
import { AiOutlineLoading3Quarters } from "react-icons/ai";

function CreateTrip() {

  const [formData, setFormData] = useState({});
  const [openDialog, setOpenDialog] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleInputChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };
  const OnGenerateTrip = async () => {
    if (formData?.noOfDays <= 0 || !formData?.location || !formData?.budget || !formData?.traveler) {
      toast("Please fill all details");
      return;
    }
    setLoading(true);
    const FINAL_PROMPT = `Generate Travel Plan for Location: ${formData?.location}, for ${formData?.noOfDays} Days for ${formData?.traveler} with a ${formData?.budget} budget.

Return ONLY a JSON array with exactly this structure, no extra text:
[
  {
    "destination": "${formData?.location}",
    "duration": "${formData?.noOfDays} Days",
    "budget": "${formData?.budget}",
    "traveler_type": "${formData?.traveler}",
    "hotels": [
      {
        "hotelName": "Hotel Name",
        "hotelAddress": "Full Address",
        "price": "Price per night",
        "rating": "4.5",
        "description": "Short description",
        "hotelImageUrl": "image url"
      }
    ],
    "itinerary": [
      {
        "day": 1,
        "plan": [
          {
            "placeName": "Place Name",
            "placeDetails": "Description",
            "ticketPricing": "Free or price",
            "bestTimeToVisit": "Morning",
            "timeToTravel": "2 hours",
            "placeImageUrl": "image url"
          }
        ]
      }
    ]
  }
]

CRITICAL: ONLY provide data for ${formData?.location}. Return pure JSON only, no markdown, no explanation.`;

    console.log("check input data: ", formData?.location);
    console.log("full prompt being sent: ", FINAL_PROMPT);

    try {
      // 4. Gemini AI Call
      const result = await chatSession.sendMessage(FINAL_PROMPT);

      // AI ka response console mein check karo
      console.log("--AI RESPONSE--", result?.response?.text());
      setLoading(false);
      Saveaitrip(result?.response?.text());

      // Yahan  response ko save kar sakta hai (Firebase ya state mein)
      toast("Trip Generated Successfully!");

    } catch (error) {
      console.error("Gemini Error:", error);
      toast("Something went wrong with AI. Please try again.");
    }
  };
  const Saveaitrip = async (TripData) => {
  const user = JSON.parse(localStorage.getItem('user'));
  const docId = Date.now().toString();

  await setDoc(doc(db, "AiTrips", docId), {
    userSelection: formData,
    tripData: JSON.parse(TripData),
    userEmail: user?.email,
    id: docId,
  });

  setLoading(false);
  navigate('/view-trip/' + docId);
}
  const loadOptions = async (inputValue) => {
    if (!inputValue) return [];

    const resetForm = () => {
      setFormData({});
    }

    // Dashboard se mila hua Access Token yahan dalo
    const API_KEY = 'pk.12bb3a96033807a031c7cf6d9f1a914d';

    const url = `https://us1.locationiq.com/v1/autocomplete?key=${API_KEY}&q=${inputValue}&format=json`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data && Array.isArray(data)) {
        return data.map((item) => ({
          label: item.display_name,
          value: item
        }));
      }
      return [];
    } catch (error) {
      console.error("Error fetching locations:", error);
      return [];
    }
  };
  // 1. Travelers Options
  const SelectTravelerList = [
    { id: 1, title: 'Solo Traveler', desc: 'Exploring at your own pace', icon: '👤', people: '1' },
    { id: 2, title: 'Couple', desc: 'Romantic getaways', icon: '💑', people: '2 People' },
    { id: 3, title: 'Family', desc: 'Kid-friendly activities', icon: '👨‍👩‍👧‍', people: '3 to 5 People' },
    { id: 4, title: 'Group/Friends', desc: 'Thrill seekers group', icon: '👯', people: '5 to 10 People' },
  ];

  // 2. Budget Options
  const SelectBudgetOptions = [
    { id: 1, title: 'Budget Friendly', desc: 'Stay conscious of costs', icon: '💵' },
    { id: 2, title: 'Moderate', desc: 'Keep cost on the average side', icon: '💰' },
    { id: 3, title: 'Luxury', desc: 'Dont worry about cost', icon: '💎' },
  ];

  return (
    <div className='sm:px-10 md:px-32 lg:px-51 xl:px-10 px-5 mt-10 flex flex-col items-center'>
      <h2 className='font-bold text-3xl font-poppins text-center'>Have Some Rest, We'll Do the Rest</h2>
      <p className='mt-3 text-gray-500 text-xl text-center'>Just share a few details, and our AI will create a personalized travel experience just for you.</p>

      <div className='mt-20 flex flex-col gap-10 w-full max-w-4xl'>

        {/* Destination Section */}
        <div>
          <h2 className='text-xl my-3 font-medium'>Enter your dream destination</h2>
          <AsyncSelect
            // Baki loadOptions wala logic yahan rahega...
            cacheOptions
            isClearable={true}
            loadOptions={loadOptions} // Ye line add karna mat bhulna
            value={formData?.location ? { label: formData.location, value: formData.location } : null}
            defaultOptions
            onChange={(v) => handleInputChange('location', v.label)}
            placeholder="Search for a place...."
            className="text-block w-full"

          />
        </div>

        {/* Days Section */}
        <div>
          <h2 className='text-xl my-3 font-medium'>How many days are you planning your trip?</h2>
          <input
            placeholder='Ex. 3'
            type="number"
            className='w-full border rounded-lg p-3 outline-none focus:border-blue-500'
            onChange={(e) => handleInputChange('noOfDays', e.target.value)}
          />
        </div>

        {/* Budget Section */}
        <div>
          <h2 className='text-xl my-3 font-medium'>What is your budget??</h2>
          <div className='grid grid-cols-3 gap-5 mt-5'>
            {SelectBudgetOptions.map((item, index) => (
              <div key={index}
                onClick={() => handleInputChange('budget', item.title)}
                className={`p-4 border rounded-lg cursor-pointer hover:shadow-lg transition-all
                ${formData?.budget === item.title && 'shadow-lg border-black'}`}>
                <h2 className='text-4xl'>{item.icon}</h2>
                <h2 className='font-bold text-lg'>{item.title}</h2>
                <h2 className='text-sm text-gray-500'>{item.desc}</h2>
              </div>
            ))}
          </div>
        </div>

        {/* Travelers Section */}
        <div>
          <h2 className='text-xl my-3 font-medium'>Who are you traveling with?</h2>
          <div className='grid grid-cols-3 gap-5 mt-5'>
            {SelectTravelerList.map((item, index) => (
              <div key={index}
                onClick={() => handleInputChange('traveler', item.title)}
                className={`p-4 border rounded-lg cursor-pointer hover:shadow-lg transition-all
                ${formData?.traveler === item.title && 'shadow-lg border-black'}`}>
                <h2 className='text-4xl'>{item.icon}</h2>
                <h2 className='font-bold text-lg'>{item.title}</h2>
                <h2 className='text-sm text-gray-500'>{item.desc}</h2>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div>
        <button
          disabled={loading}
          className='mt-10 p-4 mb-10 bg-black text-white rounded-lg px-10 hover:bg-gray-800'
          onClick={OnGenerateTrip}>
          {loading ?
            <AiOutlineLoading3Quarters className='h-6 w-4 animate-spin' /> : 'Generate Plan'
          }

        </button>
      </div>
    </div>
  );
}

export default CreateTrip 