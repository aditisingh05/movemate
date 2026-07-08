import { motion } from 'framer-motion';
import { useContext, useState } from 'react';
import { LuCircleAlert, LuTrainFront } from 'react-icons/lu';
import Container3D from '../../components/Animations/Container3D';
import CustomDiv from '../../components/Animations/CustomDiv';
import MoveMateAesthetic from '../../components/Animations/MoveMateAsthetic';
import DropDownInput from '../../components/inputs/DropDownInput';
import PhotoSelector from '../../components/inputs/ImageInput';
import Input from '../../components/inputs/Input';
import AppLayout from '../../components/Layout/AppLayout';
import { API_PATHS } from '../../utils/apiPaths';
import axiosInstance from '../../utils/axiosInstance';
import { cityList, states } from '../../utils/helper';
import TravelBelow from './TravelBelow';
import { toast } from 'react-toastify';
import uploadImage from '../../utils/uploadImage';
import { AuthContext } from '../../context/AuthContext';

const VerifyTravel = () => {
  const [travelData, setTravelData] = useState({
    pickUpCity: 'Patna',
    pickUpState: 'Bihar',
    dropState: 'Jharkhand',
    dropCity: 'Dhanbad',
    travelMode: 'Train',
    startDate: '',
    endDate: '',
    travelDetails: '',
    imageUrl: '',
    imageProof: null,
    publicId: '',
  });
  const [errorMsg, setErrorMsg] = useState(null);
  const { loading, setLoading, user } = useContext(AuthContext)
  const validateInputs = () => {
    const errors = [];
    const start = new Date(travelData.startDate).getTime();
    const end = new Date(travelData.endDate).getTime();
    const now = Date.now();

    if (!travelData.startDate || !travelData.endDate) {
      errors.push("Fill the dates. ");
    } else if (start < now || start > end) {
      errors.push("Please fill valid dates ");
    }

    if (!travelData.travelDetails.trim()) {
      errors.push("Provide travel details. ");
    }

    if (!travelData.imageUrl) {
      errors.push("Please provide either vehicle number or ticket picture. ");
    }

    if (errors.length > 0) {
      setErrorMsg(errors);
      return;
    }

    handleSubmit();
  };

  const handleChange = ({ target }) => {
    setErrorMsg(null);
    const { name, value } = target;
    setTravelData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    if (!user) {
      toast.warn('Please Login')
      return ; 
    }


    setLoading(true); // ✅ start loading

    try {
      const imageResponse = await uploadImage({
        image: travelData.imageProof,
        publicId: travelData.publicId,
        folderName: 'travel',
      });

      if (!imageResponse) {
        toast.error("Image upload failed");
        setLoading(false);
        return;
      }

      travelData.publicId = imageResponse.publicId;
      travelData.imageUrl = imageResponse.imageUrl;

      const response = await axiosInstance.post(API_PATHS.TRAVEL.POST_TRAVEL, {
        startAddress: {
          city: travelData.pickUpCity,
          state: travelData.pickUpState,
        },
        endAddress: {
          city: travelData.dropCity,
          state: travelData.dropState,
        },
        startDate: travelData.startDate,
        endDate: travelData.endDate,
        travelDetails: travelData.travelDetails,
        mode: travelData.travelMode,
        publicId: travelData.publicId,
        imageUrl: travelData.imageUrl,
      });

      if (response.data.success) {
        toast.success("Travel Details Saved Successfully");

        // ✅ Reload after slight delay so toast is visible
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      } else {
        toast.error("Error saving travel details");

        // Optional: delete image if response failed
        if (travelData.publicId) {
          await axiosInstance.post(API_PATHS.IMAGE.DELETE_IMAGE, {
            publicId: travelData.publicId,
          });
        }
      }
    } catch (error) {
      console.error("Submission Error:", error);

      // ✅ Delete uploaded image on error
      if (travelData.publicId) {
        await axiosInstance.post(API_PATHS.IMAGE.DELETE_IMAGE, {
          publicId: travelData.publicId,
        });
      }

      toast.error("An error occurred while saving travel details");
    } finally {
      setLoading(false); // ✅ always end loading
    }
  };


  return (
    <div className='flex flex-col '>
      <div className="p-4 md:p-10 flex flex-col lg:flex-row gap-10 min-h-screen text-black">
        {/* Left Form Panel */}
        <motion.div
          initial={{ opacity: 1, x: -500 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5 }}
          className="w-full lg:w-2/5 flex flex-col gap-6 p-4 border- md:border-10 rounded-4xl shadow-[0_-4px_12px_rgba(0,0,0,1.75)]"
        >
          <CustomDiv>
            <p className="py-5 font-light text-3xl sm:text-4xl">
              <span className="border-black border-b-[0.5px] leading-none pb-0">Add Your Travel Info</span>
            </p>
          </CustomDiv>

          <div className='flex flex-col sm:flex-row gap-2'>
            <div className='w-full sm:w-3/5'>
              <DropDownInput
                labelClass="text-[16px] sm:text-[20px]"
                label="Pickup State"
                name="pickUpState"
                options={states}
                value={travelData.pickUpState}
                onChange={({ target }) =>
                  setTravelData((prev) => ({
                    ...prev,
                    pickUpState: target.value,
                    pickUpCity: '',
                  }))
                }
              />
            </div>
            <div className='w-full sm:w-2/5'>
              <DropDownInput
                labelClass="text-[16px] sm:text-[20px]"
                label="Pickup City"
                name="pickUpCity"
                options={cityList[travelData.pickUpState] || []}
                value={travelData.pickUpCity}
                onChange={({ target }) =>
                  setTravelData((prev) => ({ ...prev, pickUpCity: target.value }))
                }
              />
            </div>
          </div>

          <div className='flex flex-col sm:flex-row gap-2'>
            <div className='w-full sm:w-3/5'>
              <DropDownInput
                labelClass="text-[16px] sm:text-[20px]"
                label="Drop State"
                name="dropState"
                options={states}
                value={travelData.dropState}
                onChange={({ target }) =>
                  setTravelData((prev) => ({
                    ...prev,
                    dropState: target.value,
                    dropCity: '',
                  }))
                }
              />
            </div>
            <div className='w-full sm:w-2/5'>
              <DropDownInput
                labelClass="text-[16px] sm:text-[20px]"
                label="Drop City"
                name="dropCity"
                options={cityList[travelData.dropState] || []}
                value={travelData.dropCity}
                onChange={({ target }) =>
                  setTravelData((prev) => ({ ...prev, dropCity: target.value }))
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
            <DropDownInput
              label="Mode of Travel"
              labelClass="text-[16px] sm:text-[20px]"
              name="travelMode"
              options={['Train', 'Personal Vechile', 'Flight']}
              value={travelData.travelMode}
              onChange={handleChange}
              placeholder="Train, Bus, etc."
              type="text"
            />
            <Input
              label="Travel Details"
              labelClass="text-[16px] sm:text-[20px]"
              name="travelDetails"
              value={travelData.travelDetails}
              onChange={handleChange}
              placeholder="Ticket No. / Vehicle Info"
              type="text"
            />
          </div>

          <div className='flex flex-col sm:flex-row justify-between gap-2'>
            <Input
              label="Start Date"
              labelClass="text-[16px] sm:text-[20px]"
              value={travelData.startDate}
              name="startDate"
              onChange={handleChange}
              type="date"
            />
            <Input
              label="End Date"
              value={travelData.endDate}
              name="endDate"
              labelClass="text-[16px] sm:text-[20px]"
              onChange={handleChange}
              type="date"
            />
          </div>

          <div className="pt-6 flex-col items-center">
            <p className="text-lg sm:text-xl font-medium mb-1">Select Image</p>
            <PhotoSelector
              image={travelData.imageProof}
              setImage={(val) => setTravelData((prev) => ({ ...prev, imageProof: val }))}
              preview={travelData.imageUrl}
              setPreview={(val) => setTravelData((prev) => ({ ...prev, imageUrl: val }))}
              logo={<LuTrainFront />}
              text="Travel Proof"
            />
          </div>

          {errorMsg && (
            <div className='flex items-center gap-2 text-[11px] font-medium text-amber-600 bg-amber-100 px-2 py-0.5 my-1 rounded'>
              <LuCircleAlert className='text-md' />
              {errorMsg.join(' ')}
            </div>
          )}

          <button
            onClick={validateInputs}
            type="button"
            className={`mt-6 px-6 py-3 rounded btn-primary ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
            disabled={loading}
          >
            {loading ? 'Submitting...' : 'Submit'}
          </button>

        </motion.div>

        {/* Right Section */}
        <motion.div className="hidden lg:block w-0 border-r border-gray-300" />

        <motion.div
          className="hidden lg:flex w-full lg:w-1/2 items-center justify-center"
          initial={{ opacity: 1, x: 500 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5 }}
        >
          <CustomDiv from="right">
            <Container3D classPassed='pt-20 mx-10'>
              <MoveMateAesthetic classStyle='w-full flex justify-center items-center text-5xl sm:text-7xl' />
            </Container3D>
          </CustomDiv>
        </motion.div>
      </div>

      <TravelBelow />
    </div>
  );
};

export default AppLayout()(VerifyTravel);
