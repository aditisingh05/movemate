import { useContext, useState } from 'react';
import { LuCar, LuCircleAlert } from 'react-icons/lu';
import DropDownInput from '../../components/inputs/DropDownInput';
import ImageInput from '../../components/inputs/ImageInput';
import Input from '../../components/inputs/Input';
import { cityList, states } from '../../utils/helper';
import { FaAcquisitionsIncorporated } from 'react-icons/fa';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import { toast } from 'react-toastify';
import uploadImage from '../../utils/uploadImage';
import { CloudHail } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';

const TravelEditForm = ({ data
    , setOpenEditModal,
    openEditModal
}) => {
    const ID = data.travellerId._id;
    const [errors, setErrors] = useState('');
    const formatDateInput = (date) => {
        if (!date) return '';
        return new Date(date).toISOString().split('T')[0];
    };
    const {loading ,setLoading}=useContext(AuthContext);



    const [travelData, setTravelData] = useState({
        startDate: formatDateInput(data?.startDate),
        endDate: formatDateInput(data?.endDate),
        startCity: data?.startAddress.city || "",
        startState: data?.startAddress.state || "",
        endCity: data?.endAddress.city || "",
        endState: data?.endAddress.state || "",
        travelDetails: data?.travelDetails || "",
        image: null,
        mode: data?.mode || "",
        imageUrl: null,
        previewUrl: data?.imageUrl,
        publicId: ''
    });

    const validateInput = () => {
        const today = new Date();
        const start = new Date(travelData?.startDate);
        const end = new Date(travelData?.endDate);

        // Basic required fields
        if (!travelData?.startState?.trim()) {
            setErrors("Please select a valid Start State.");
            return false;
        }
        if (!travelData?.startCity?.trim()) {
            setErrors("Please select a valid Start City.");
            return false;
        }
        if (!travelData?.endState?.trim()) {
            setErrors("Please select a valid End State.");
            return false;
        }
        if (!travelData?.endCity?.trim()) {
            setErrors("Please select a valid End City.");
            return false;
        }

        // Validate Start Date
        if (!travelData?.startDate || isNaN(start.getTime())) {
            setErrors("Please select a valid Start Date.");
            return false;
        }

        // Validate End Date
        if (!travelData?.endDate || isNaN(end.getTime())) {
            setErrors("Please select a valid End Date.");
            return false;
        }

        if (start < today.setHours(0, 0, 0, 0)) {
            setErrors("Start Date cannot be in the past.");
            return false;
        }

        if (start > end) {
            setErrors("Start Date cannot be after End Date.");
            return false;
        }

        if (!travelData?.travelDetails?.trim() || travelData.travelDetails.trim().length < 10) {
            setErrors("Please enter at least 10 characters for travel details.");
            return false;
        }

        if (!travelData?.mode?.trim()) {
            setErrors("Please select a travel mode.");
            return false;
        }

        if (!travelData?.image) {
            setErrors("Image not found.");
            return false;
        }

        // Optional: Validate image file type
        const allowedTypes = ["image/jpeg", "image/png", "image/jpg", "image/webp"];
        if (travelData.image && !allowedTypes.includes(travelData.image.type)) {
            setErrors("Only JPG, PNG, or WEBP images are allowed.");
            return false;
        }

        setErrors('');
        return true;
    };



    const handleChange = ({ target }) => {

        setErrors('');
        const { name, value } = target;
        setTravelData((prev) => ({
            ...prev, [name]: value
        }))
    }
    const handleSubmit = async () => {

        if (!validateInput()) {
            return;
        }
        setLoading(true);
        try {
            if (travelData.image) {
                console.log(travelData.image, 'hhhhhh')
                const imageResponse = await uploadImage({ image: travelData.image, publicId: travelData.publicId, folderName: 'travel' });
                console.log('first----------------------------------------------------->', imageResponse.imageUrl)
                travelData.imageUrl = imageResponse.imageUrl;
                travelData.publicId = imageResponse.publicId
            }
            console.log(travelData, 'nananna');
            console.log(data._id)
            const response = await axiosInstance.patch(API_PATHS.TRAVEL.UPDATE_TRAVEL(data._id), {
                travellerId: data.travellerId._id,
                endDate: travelData.endDate,
                startDate: travelData.startDate,
                startAddress: {
                    city: travelData.startCity,
                    state: travelData.startState,
                    pincode: '800025'
                },
                endAddress: {
                    city: travelData.endCity,
                    state: travelData.endState,
                    pincode: '800025'
                },
                travelDetails: travelData.travelDetails,
                imageUrl: travelData.imageUrl,
                mode: travelData.mode,
                publicId: travelData.publicId
            })

            console.log(response.data.updatedTravel);
            if (response) {
                toast.success('Travel Updated')
                console.log('Travel Upadated Successfully')
                setOpenEditModal(false);
                window.location.reload();
                setLoading(false);
                return;

            }
            else {
                if (travelData.imageUrl) {
                    toast.warn('Try Again')
                    await axiosInstance.post(API_PATHS.IMAGE.DELETE_IMAGE, { publicId: travelData.publicId })
                }
            }

            setLoading(false);
        }
        catch (error) {
            try {
                if (travelData.imageUrl) {
                    await axiosInstance.post(API_PATHS.IMAGE.DELETE_IMAGE, { publicId: travelData.publicId })
                    toast.warn('Try Again from catch')
                }

            } catch (deleteError) {
                console.warn("Error deleting uploaded image:", deleteError.message);

            }
            toast.error('Failed To Update travel ');
            setOpenEditModal(false);
            setLoading(false)
        }

    }







    return (
        <div>

            <p className='py-5 font-light text-4xl'>Edit Your Travel</p>


            <div className='flex flex-col md:flex-row justify-around gap-4 my-4'>
                <DropDownInput
                    labelClass="text-black text-[18px]"
                    label="Start State"
                    name="startState"
                    options={states}
                    value={travelData.startState}
                    onChange={({ target }) => {
                        const { value } = target;
                        setTravelData(prev => ({
                            ...prev,
                            startState: value,
                            startCity: '' // Reset city when state changes
                        }));
                    }}
                />

                <DropDownInput
                    labelClass="text-black text-[18px]"
                    label="Start City"
                    name="startCity"
                    options={cityList[travelData.startState] || []}
                    value={travelData.startCity}
                    onChange={({ target }) => {
                        setTravelData(prev => ({
                            ...prev,
                            startCity: target.value
                        }));
                    }}
                />
            </div>
            <div className='flex flex-col md:flex-row justify-around gap-4 my-4'>
                <DropDownInput
                    labelClass="text-black text-[18px]"
                    label="End State"
                    name="endState"
                    options={states}
                    value={travelData.endState}
                    onChange={({ target }) => {
                        const { value } = target;
                        setTravelData(prev => ({
                            ...prev,
                            endState: value,
                            endCity: '' // Reset city when state changes
                        }));
                    }}
                />

                <DropDownInput
                    labelClass="text-black text-[18px]"
                    label="End City"
                    name="endCity"
                    options={cityList[travelData.endState] || []}
                    value={travelData.endCity}
                    onChange={({ target }) => {
                        setTravelData(prev => ({
                            ...prev,
                            endCity: target.value
                        }));
                    }}
                />
            </div>

            <div className=' flex flex-col md:flex-row justify-around '>


                {/* Other Inputs */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                        // labelClass="text-white text-[13px]"
                        labelClass='text-[18px]'
                        type='date'
                        label="Journey Start Date"
                        name="startDate"
                        value={travelData?.startDate}
                        onChange={handleChange}


                    />


                    <Input
                        // labelClass="text-white text-[13px]"

                        label="Journy End Date"
                        labelClass='text-[18px]'
                        name="endDate"
                        value={travelData.endDate}
                        onChange={handleChange}
                        type="date"
                    />

                </div>
            </div>

            <div className=' flex flex-col md:flex-row justify-around gap-4 my-4'>


                {/* Other Inputs */}

                <DropDownInput
                    // labelClass="text-white text-[13px]"
                    labelClass='text-[18px]'
                    options={['Train', 'Flight', 'Personal Vechile']}
                    label="Mode of Travel"
                    name="mode"
                    value={travelData?.mode}
                    onChange={({ target }) => {
                        setTravelData(prev => ({
                            ...prev, mode: target.value
                        }))
                    }}
                />

                <div className='pt-2'>

                    <Input
                        // labelClass="text-white text-[13px]"

                        label="Travel Details"
                        labelClass='text-[18px]'
                        name="travelDetails"
                        value={travelData.travelDetails}
                        onChange={handleChange}
                        type='text'
                    />

                </div>

            </div>
            <p className='bg-slate-200 rounded-full flex items-center justify-center text-red-600'><span className='font-bold'>*</span>All details are necessary</p>
            <div className='pt-10 flex-col self-start'>
                <p className='text-black pb-2 pl-3 text-xl font-light'>Select Image</p>
                <div className='flex  items-center justify-center pb-4 '>

                    <ImageInput
                        image={travelData.image}
                        preview={travelData?.previewUrl}
                        setImage={(val) => setTravelData(prev => ({ ...prev, image: val }))}
                        setPreview={(val) => setTravelData(prev => ({ ...prev, previewUrl: val }))}
                        logo={<LuCar />}
                    />
                </div>
            </div>
            {(errors) && (<div className='flex items-center gap-2 text-[11px] font-medium text-amber-600 bg-amber-100 px-2 py-0.5 my-1 rounded'>
                <LuCircleAlert className='text-md' />{errors}
            </div>)}

            <button onClick={handleSubmit} className='btn-primary'>Submit</button>







        </div >
    )
}

export default TravelEditForm
