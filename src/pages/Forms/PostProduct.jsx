import { motion } from 'framer-motion';
import { useContext, useState } from 'react';
import { LuCircleAlert, LuLuggage } from 'react-icons/lu';
import MoveMateAesthetic from '../../components/Animations/MoveMateAsthetic';
import ProductPostSide from '../../components/Extras/ProductPostSide';
import DropDownInput from '../../components/inputs/DropDownInput';
import ImageInput from '../../components/inputs/ImageInput';
import Input from '../../components/inputs/Input';
import AppLayout from '../../components/Layout/AppLayout';
import { cityList, states } from '../../utils/helper';
import { toast } from 'react-toastify';
import CustomDiv from '../../components/Animations/CustomDiv';
import ReverseMoveMate from '../../components/Animations/ReverseMoveMate';
import { API_PATHS } from '../../utils/apiPaths';
import axiosInstance from '../../utils/axiosInstance';
import uploadImage from '../../utils/uploadImage';
import { AuthContext } from '../../context/AuthContext';

const PostProduct = () => {
  const [errors, setErrors] = useState('');
  const [productData, setProductData] = useState({
    pickUpCity: 'Patna',
    pickUpState: 'Bihar',
    dropState: 'Jharkhand',
    dropCity: 'Dhanbad',
    description: '',
    value: '',
    weight: '',
    imageUrl: '',
    image: null,
    publicId:'',
  });

  const {loading ,setLoading }=useContext(AuthContext)
  const validateInput = () => {
    if (!productData?.value?.trim()) return setErrors("Give a defined Value") || false;
    if (!productData?.description?.trim()) return setErrors('Give a defined description') || false;
    if (!productData?.weight?.trim()) return setErrors('Give a defined weight') || false;
    if (!productData.image) return setErrors('Give a valid luggage Image') || false;
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateInput()) return;

    try {
      setLoading(true);
      const imageResponse = await uploadImage({image:productData.image,publicId:productData.publicId,folderName:'luggages'});
      if(imageResponse){

        console.log(imageResponse)
        productData.imageUrl = imageResponse?.imageUrl;
        productData.publicId=imageResponse?.publicId;
      }

      const response = await axiosInstance.post(API_PATHS.LUGGAGE.POST_LUGGAGE, {
        pickUpAddress: {
          city: productData.pickUpCity,
          state: productData.pickUpState,
          pincode: "800025",
        },
        dropAddress: {
          city: productData.dropCity,
          state: productData.dropState,
          pincode: "800025",
        },
        description: productData.description,
        weight: productData.weight,
        value: productData.value,
        imageUrl: productData.imageUrl,
        publicId:productData.publicId,
      });

      if (response?.data?.success) {
        toast.success("Data Saved Successfully");
        setProductData({
          pickUpCity: '', pickUpState: '', dropState: '', dropCity: '',
          description: '', value: '', weight: '', imageUrl: '', image: null
        });
      }
      setLoading(false);
    } catch (error) {
      if (productData.publicId) {
        await axiosInstance.post(API_PATHS.IMAGE.DELETE_IMAGE, {
          publicId: productData.publicId,
        });
      }

      setLoading(false);
      toast.error("An error occurred while saving travel details");
      
      console.error("error", error.message);
    }
  };

  const handleChange = ({ target }) => {
    const { name, value } = target;
    setErrors('');
    setProductData((prev) => ({ ...prev, [name]: value }));
  };

  const textToShow = {
    text: "Every day, millions of people commute... let it move value. kakanananEvery day, millions of people commute... let it move value. kakanananEvery day, millions of people commute... let it move value. kakanananEvery dan",
    title: 'Transforming Travel into Opportunity'
  };

  return (
    <div className='pt-4'>
      <ReverseMoveMate classStyle='flex flex-col items-center justify-center w-[22rem] rounded-[50px] h-20 bg-yellow-400 shadow-[0_-4px_12px_rgba(0,0,0,0.15)] px-6' textSize='3xl' />

      <div className="px-4 sm:px-8 lg:px-20 flex flex-col lg:flex-row gap-6 min-h-screen">
        <motion.div
          initial={{ opacity: 1, x: -500 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5 }}
          className="w-full lg:w-2/3 flex flex-col gap-6"
        >
          <p className='py-3 font-light text-3xl sm:text-4xl'>Add Your Product</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <DropDownInput labelClass="text-black text-[18px]" label="Pickup State" name="pickUpState" options={states} value={productData.pickUpState} onChange={({ target }) => setProductData((prev) => ({ ...prev, pickUpState: target.value, pickUpCity: '' }))} />
            <DropDownInput labelClass="text-black text-[18px]" label="Pickup City" name="pickUpCity" options={cityList[productData.pickUpState] || []} value={productData.pickUpCity} onChange={({ target }) => setProductData((prev) => ({ ...prev, pickUpCity: target.value }))} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <DropDownInput labelClass="text-black text-[18px]" label="Drop State" name="dropState" options={states} value={productData.dropState} onChange={({ target }) => setProductData((prev) => ({ ...prev, dropState: target.value, dropCity: '' }))} />
            <DropDownInput labelClass="text-black text-[18px]" label="Drop City" name="dropCity" options={cityList[productData.dropState] || []} value={productData.dropCity} onChange={({ target }) => setProductData((prev) => ({ ...prev, dropCity: target.value }))} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input labelClass="text-[18px]" label="Product Value Rupees" name="value" value={productData?.value} onChange={handleChange} placeholder="e.g. 2000" type="text" />
            <Input labelClass="text-[18px]" label="Product Weight" name="weight" value={productData.weight} onChange={handleChange} placeholder="e.g. 5 kg" type="text" />
          </div>

          <div>
            <p className='text-2xl font-light pb-2'>Product description</p>
            <textarea name="description" value={productData.description} onChange={handleChange} className="bg-gray-200 text-black p-2 w-full rounded-md outline-none" rows="4" />
          </div>

          <div className="pt-6">
            <p className='text-2xl font-light mb-2'>Select Image</p>
            <ImageInput image={productData.image} preview={productData.imageUrl} setImage={(val) => setProductData(prev => ({ ...prev, image: val }))} setPreview={(val) => setProductData(prev => ({ ...prev, imageUrl: val }))} logo={<LuLuggage />} text="Product Image" />
          </div>

          {errors && (
            <div className='flex items-center gap-2 text-[11px] font-medium text-amber-600 bg-amber-100 px-2 py-0.5 my-1 rounded'>
              <LuCircleAlert className='text-md' /> {errors}
            </div>
          )}

          <button onClick={handleSubmit} className='btn-primary w-fit'>Submit</button>
        </motion.div>

        <motion.div className="hidden lg:block w-[1px] bg-gray-300" />

        <motion.div className="w-full lg:w-1/3 mt-10 lg:mt-0">
          <div className='bg-black/20 shadow-md rounded-3xl p-6'>
            <MoveMateAesthetic textSize='text-5xl md:text-7xl' classStyle='pt-10 pb-10 ' textToShow={textToShow} />
          </div>
        </motion.div>
      </div>

      <hr className='my-10 mx-10' />

      <div className='pt-10 flex flex-col items-center justify-center'>
        <CustomDiv className='py-3 '><p className='bg-red-400 px-2 py-1 mt-5 inline text-sm md:text-lg rounded-4xl'>Travel anyway? Why not earn today! 💲</p></CustomDiv>
        <CustomDiv className='py-3 ' from='right'><p className='bg-yellow-400 py-1 px-2 mt-5 inline text-sm md:text-lg rounded-4xl'>Empty hands? Carry dreams. With MOVEMATE. 👐</p></CustomDiv>
        <CustomDiv className='py-3 '><p className='bg-black py-1 text-white px-2 mt-5 inline text-sm md:text-lg rounded-4xl'>Miles turn to money with MOVEMATE 😏</p></CustomDiv>
        <CustomDiv className='py-3 ' from='right'><p className='bg-blue-200 py-1 px-2 mt-5 inline text-sm md:text-lg rounded-4xl'>Let your journey earn. Choose MOVEMATE</p></CustomDiv>
      </div>

      <div className=' px-4 sm:px-8  lg:px-20 pt-20'>
        <ProductPostSide />
      </div>
    </div>
  );
};

export default AppLayout()(PostProduct);
