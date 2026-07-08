import React, { createContext, useContext, useEffect, useState } from 'react'
import axiosInstance from '../utils/axiosInstance';
import { API_PATHS } from '../utils/apiPaths';
import { toast } from 'react-toastify'
import { AuthContext } from './AuthContext';

export const LuggageContext = createContext();

const LuggageContextFile = ({ children }) => {

  const [allLuggages, setAllLuggages] = useState([]);
  const [myAllLuggages, setMyAllLuggages] = useState([]);
  const [loading, setLoading] = useState(true);

  const { user } = useContext(AuthContext);

  const getAllLuggages = async () => {
    try {
      setLoading(true);
      const receivedResponse = await axiosInstance.get(API_PATHS.LUGGAGE.GET_ALL_LUGGAGE)
      setAllLuggages(receivedResponse?.data?.data);
      return receivedResponse?.data?.data;
    } catch (error) {
      console.log('ERROR FETCHING LUGGAGES');
      // toast.error("Error fetching all luggages");
    } finally {
      setLoading(false);
    }
  }

  const filteredLuggages = async (data) => {
    try {
      setLoading(true);
      const receivedResponse = await axiosInstance.post(API_PATHS.LUGGAGE.FILTERED_LUGGAGE, data);
      return receivedResponse.data?.data;
    } catch (error) {
      toast.error("Error occurred while filtering luggage");
    } finally {
      setLoading(false);
    }
  }

  const getLuggagesByUser = async () => {
    try {
      if (!user) return;
      setLoading(true);
      const response = await axiosInstance.get(API_PATHS.LUGGAGE.GET_MY_LUGGAGE);

      if (!response) {
        toast.error('Error fetching user luggages');
      } else {
        setMyAllLuggages(response?.data?.data);
        return response?.data;
      }
    } catch (error) {
      console.log("Error fetching user luggages");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getAllLuggages();
  }, [])

  const deleteLuggage = async (id) => {
    try {
      setLoading(true);
      const response = await axiosInstance.delete(API_PATHS.LUGGAGE.DELETE_LUGGAGE(id));
      if (response?.data?.success) {
        toast.success("Luggage Deleted Successfully!");
        return response.data;
      }
    } catch (err) {
      console.log('ERROR DELETING LUGGAGE');
      toast.error("Error deleting luggage");
    } finally {
      setLoading(false);
    }
  }

  return (
    <LuggageContext.Provider value={{ getAllLuggages, myAllLuggages, allLuggages, filteredLuggages, getLuggagesByUser, deleteLuggage, loading }}>
      {children}
    </LuggageContext.Provider>
  )
}

export default LuggageContextFile;
