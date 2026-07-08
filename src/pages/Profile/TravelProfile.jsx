import { useContext, useEffect, useState } from 'react'
import CustomFadeInOut from '../../components/Animations/CustomFadeInOut'

import { Link, useNavigate } from 'react-router-dom'
import CustomDiv from '../../components/Animations/CustomDiv'
import TravelCard from '../../components/Cards/TravelCard'
import Modals from '../../components/Modals'
import { AuthContext } from '../../context/AuthContext'
import { TravelContext } from '../../context/TravelContextFile'
import { API_PATHS } from '../../utils/apiPaths'
import axiosInstance from '../../utils/axiosInstance'
import TravelEditForm from '../Forms/TravelEditForm'
import { toast } from 'react-toastify'
import ShowLuggageHistoryCard from '../../components/Cards/ShowLuggageHistoryCard'
import LuggageBookedCard from '../../components/Cards/LuggageBookedCard'
const TravelProfile = () => {

    // const [travelHistory, setTravelHistory] = useState([])

    const navigate = useNavigate();
    // console.log(travelHistory)
    const { fetchUserTravel, userAllTravel } = useContext(TravelContext);
    console.log(userAllTravel,'fayayayay')
    const { user } = useContext(AuthContext);
    useEffect(() => {
        fetchUserTravel();
    }, [])
    
    const [openEditModal, setOpenEditModal] = useState(false)
    const [dataToDelete, setDataToDelete] = useState(null);
    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    const [dataToEdit, setDataToEdit] = useState(null);
    const [luggageModalData,setLuggageModalData]=useState([]);
    const [openLuggageModal,setOpenLuggageModal]=useState(false);
    useEffect(() => {
        console.log(luggageModalData, 'helloe')
    }, [luggageModalData])
    
    const handleDelete=async(id)=>{
        try{

            const response=await axiosInstance.delete(API_PATHS.TRAVEL.DELETE_TRAVEL(id));
            if(response?.data?.success){
                toast.success('Data Deleted SuccessFully')
            }
            else{
                toast.error('Unable To delete')
            }

            setOpenDeleteModal(false);
            setDataToDelete(null);
            window.location.reload();


        }catch(error){
            console.log(error.message);
            
            toast.error(error.message)
        }

    }

    return (
        <CustomFadeInOut>
            <div className='bg-gray-100  min-h-screen rounded-4xl'>

                <div className='flex justify-between p-10'>

                    <p className=' text-4xl  '>Travel Profile</p>
                    <button onClick={() => navigate('/travel-services')} className='bg-black text-white p-4 rounded-2xl transition-transform duration-300 transform hover:scale-105 shadow-[0_-4px_12px_rgba(0,0,0,0.55)]'>Add Travel Details</button>
                </div>

                <div className='px-10 py-10 '>
                    <p className='text-2xl '> Your Activities In travel 👇🏻
                    </p>


                    {userAllTravel?.length == 0 && (
                        <div className=''>
                            <div className='h-30'></div>
                            <div className="self-start text-4xl md:text-8xl font-thin ">Currently, </div>
                            <div className="self-start text-4xl md:text-8xl font-thin ">no available </div>
                            <div className="self-start text-4xl md:text-8xl font-thin ">travel history or plans </div>

                            <Link to='/travel-services' className='self-start text-5xl flex pt-10 text-green  '> Let's Add Now??</Link>
                            <p className='text-2xl pt-2'>If currently have travel plans sponsor your travel by another customer</p>
                        </div>

                    )}
                    <div className=' flex flex-col gap-4 max-h-screen scrollbar-hide overflow-y-auto'>

                        {userAllTravel?.map((item, index) => (
                            <CustomDiv key={`travel_${index}`} className='gap-2'>
                                <TravelCard
                                    
                                    setDataToDelete={setDataToDelete}
                                    setDataToEdit={setDataToEdit}
                                    setOpenDeleteModal={setOpenDeleteModal}
                                    setOpenEditModal={setOpenEditModal}
                                    setOpenLuggageModal={setOpenLuggageModal}
                                    setLuggageModalData={setLuggageModalData}
                                    {...item} />
                            </CustomDiv>
                        ))}

                    </div>

                </div>

                <Modals isOpen={openEditModal}
                    onClose={() => setOpenEditModal(false)}
                    title="Edit Travel Details"
                    hideHeader


                >
                    <CustomFadeInOut>
                        <TravelEditForm data={dataToEdit} openEditModal={openEditModal} setOpenEditModal={setOpenEditModal} />
                    </CustomFadeInOut>
                </Modals>

                <Modals
                    isOpen={openDeleteModal}
                    onClose={() => { setOpenDeleteModal(false); setDataToDelete(null); }}
                >
                    <div className="flex flex-col items-center justify-center p-6">
                        {/* Warning Icon */}
                        <div className="bg-red-100 p-4 rounded-full mb-4">
                            <svg className="w-12 h-12 text-red-600" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M4.293 4.293a1 1 0 011.414 0L12 10.586l6.293-6.293a1 1 0 111.414 1.414L13.414 12l6.293 6.293a1 1 0 01-1.414 1.414L12 13.414l-6.293 6.293a1 1 0 01-1.414-1.414L10.586 12 4.293 5.707a1 1 0 010-1.414z" />
                            </svg>
                        </div>

                        {/* Confirmation Message */}
                        <h2 className="text-2xl font-semibold text-gray-800 mb-2">Are you sure?</h2>
                        <p className="text-gray-600 text-center mb-6 px-4">
                            This action cannot be undone. Do you really want to delete this item?
                        </p>

                        {/* Action Buttons */}
                        <div className="flex gap-4">
                            <button
                                onClick={() => { setOpenDeleteModal(false); setDataToDelete(null); }}
                                className="px-6 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-800 transition"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={() => { handleDelete(dataToDelete); }}
                                className="px-6 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white transition"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </Modals>
                    <Modals onClose={()=>{setOpenLuggageModal(false)}} isOpen={openLuggageModal}>
                        
                       {luggageModalData.map((item,index)=>(
                               <LuggageBookedCard item={item} />
                       ))} 
                    </Modals>
            </div>
        </CustomFadeInOut>
    )
}

export default TravelProfile