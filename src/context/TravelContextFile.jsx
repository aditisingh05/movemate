import React, { createContext, useState } from 'react'
import axiosInstance from '../utils/axiosInstance';
import { API_PATHS } from '../utils/apiPaths';
import { toast } from 'react-toastify';

export const TravelContext = createContext();

const TravelContextFile = ({ children }) => {

  const [userAllTravel, setUserAllTravel] = useState([]);
  const [loading, setLoading] = useState(false);

  const createTravel = async (data) => {
    try {
      setLoading(true);
      const response = await axiosInstance.post(API_PATHS.TRAVEL.POST_TRAVEL, data);
      if (response?.data?.success) {
        console.log("message --> ", response.data.message);
        return response?.data?.data;
      }
    }
    catch (error) {
      toast.error("Error in posting Travel Details ")
    } finally {
      setLoading(false);
    }
  }

  const fetchUserTravel = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(API_PATHS.TRAVEL.GET_MY_TRAVEL);
      if (response.data.success) {
        setUserAllTravel(response?.data?.travel)
        return response.data;
      } else {
        toast.error('No data');
      }
    } catch (error) {
      console.log('error in fetching travel details')
    } finally {
      setLoading(false);
    }
  }

  const filteredTravel = async (data) => {
    try {
      setLoading(true);
      const receivedData = await axiosInstance.post(API_PATHS.TRAVEL.FITERED_TRAVEL, data);
      console.log(receivedData, 'receivedData  ->>>>>>><<<<<<<<<<<<<<<<--------')
      return receivedData.data?.travelData;
    } catch (error) {
      console.log('Unable to fetch data', error.message);
      return null;
    } finally {
      setLoading(false);
    }
  }

  const getLuggageByTravelId = async (data) => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(API_PATHS.MATCHED.GET_LUGGAGE_BY_TRAVEL_ID(data));
      console.log("response in the getLuggageByTravelId -----> ", response);
      return response.data;
    } catch (error) {
      console.log("catch error in the getLuggageByTravelId", error.message)
    } finally {
      setLoading(false);
    }
  }

  return (
    <TravelContext.Provider value={{ createTravel, fetchUserTravel, filteredTravel, getLuggageByTravelId, userAllTravel, loading }}>
      {children}
    </TravelContext.Provider>
  )
}

export default TravelContextFile;