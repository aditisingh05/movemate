import React, { useContext, useEffect, useState } from 'react'
import DropDownInput from '../../components/inputs/DropDownInput';
import Input from '../../components/inputs/Input';
import { states, cityList } from '../../utils/helper';
import ImageInput from '../../components/inputs/ImageInput'
import { LuCircleAlert, LuLuggage } from 'react-icons/lu';
import uploadImage from '../../utils/uploadImage';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import { AuthContext } from '../../context/AuthContext';
import { toast } from 'react-toastify';
const ProductEditForm = ({ data,
    openLuggageModel, setOpenLuggageModel

}) => {
    console.log(data, 'Y"JANSNSNNSNN')
    const senderId = data?.senderId;
    const { loading, setLoading } = useContext(AuthContext)
    // console.log(senderId,"BRo")
    const [errors, setErrors] = useState('');
    const [productData, setProductData] = useState({

        pickUpCity: data?.pickUpAddress?.city || "",
        pickUpState: data?.pickUpAddress?.state || "",
        dropState: data?.dropAddress?.state || "",
        dropCity: data?.dropAddress?.city || "",
        description: data?.description || '',
        value: data?.value || '',
        weight: data?.weight || '',
        imageUrl: null,
        previewUrl: data.imageUrl || "",
        image: null,
        publicId: '',

    });
    useEffect(() => {
        console.log(productData)
    }, [productData])
    const handleChange = ({ target }) => {
        const { name, value } = target;
        console.log(name)
        setProductData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const validateInput = () => {
        if (!productData.pickUpState?.trim()) {
            setErrors('Please select a pick-up state.');
            return false;
        }
        if (!productData.pickUpCity?.trim()) {
            setErrors('Please select a pick-up city.');
            return false;
        }
        if (!productData.dropState?.trim()) {
            setErrors('Please select a drop state.');
            return false;
        }
        if (!productData.dropCity?.trim()) {
            setErrors('Please select a drop city.');
            return false;
        }
        if (!productData.description?.trim()) {
            setErrors('Please enter a product description.');
            return false;
        }
        if (!productData.value?.toString().trim()) {
            setErrors('Please enter the product value.');
            return false;
        }
        if (!productData.image) {
            setErrors('Image Not found');
            return false;
        }
        // if (isNaN(productData.value) || Number(productData.value) <= 0) {
        //     setErrors('Product value must be a valid positive number.');
        //     return false;
        // }
        if (!productData.weight?.toString().trim()) {
            setErrors('Please enter the product weight.');
            return false;
        }
        // if (isNaN(productData.weight) || Number(productData.weight) <= 0) {
        //     setErrors('Product weight must be a valid positive number.');
        //     return false;
        // }

        // Optional: Validate image if required
        // if (!productData.image && !productData.previewUrl) {
        //     setErrors('Please upload a product image.');
        //     return false;
        // }

        setErrors('');
        return true;
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateInput()) return;

        try {
            setLoading(true);

            let uploadedImage = null;

            // Upload image if present
            if (productData?.image) {
                try {
                    uploadedImage = await uploadImage({
                        image: productData.image,
                        publicId: productData.publicId,
                        folderName: 'luggages'
                    });

                    if (!uploadedImage || !uploadedImage.imageUrl) {
                        throw new Error("Image upload failed.");
                    }

                    productData.imageUrl = uploadedImage.imageUrl;
                    productData.publicId = uploadedImage.publicId;
                } catch (err) {
                    toast.error("Image upload failed.");
                    setLoading(false);
                    return;
                }
            }

            // Update product data
            const response = await axiosInstance.patch(API_PATHS.LUGGAGE.UPDATE_LUGGAGE(data?._id), {
                senderId: senderId?._id,
                description: productData.description,
                weight: productData.weight,
                value: productData.value,
                pickUpAddress: {
                    state: productData.pickUpState,
                    city: productData.pickUpCity,
                    pincode: '800025'
                },
                dropAddress: {
                    state: productData.dropState,
                    city: productData.dropCity,
                    pincode: '800025'
                },
                publicId: productData.publicId,
                imageUrl: productData.imageUrl,
            });

            if (response?.data?.updatedLuggage) {
                toast.success("Product updated successfully.");
                setOpenLuggageModel(false);

                
                window.location.reload();
                return;
            }else {
                // Cleanup uploaded image if update failed
                if (productData.publicId) {
                    console.log('Error while updating data')
                    await axiosInstance.post(API_PATHS.IMAGE.DELETE_IMAGE, {
                        publicId: productData.publicId,
                    });
                }
                toast.error("Failed to update product.");
            }
        } catch (error) {
            console.error("ERROR IN SUBMISSION:", error.message);
            toast.error("An error occurred. Please try again.");

            // Cleanup uploaded image in catch
            if (productData.publicId) {
                try {
                    console.log('ERROR in catch ',error)
                    await axiosInstance.post(API_PATHS.IMAGE.DELETE_IMAGE, {
                        publicId: productData.publicId,
                    });
                } catch (deleteError) {
                    console.warn("Error deleting uploaded image:", deleteError.message);
                }
            }
        } finally {
            setLoading(false);
        }
    };


    return (
        <div>

            <p className='py-5 font-light text-4xl'>Edit Your Product</p>



            {/* Pickup Details */}
            <div className='flex flex-col md:flex-row justify-around gap-4 my-4'>
                <DropDownInput
                    labelClass="text-black text-[18px]"
                    label="Pickup State"
                    name="pickUpState"
                    options={states}
                    value={productData.pickUpState}
                    onChange={({ target }) => {
                        const { value } = target;
                        setProductData(prev => ({
                            ...prev,
                            pickUpState: value,
                            pickUpCity: '' // Reset city when state changes
                        }));
                    }}
                />

                <DropDownInput
                    labelClass="text-black text-[18px]"
                    label="Pickup City"
                    name="pickUpCity"
                    options={cityList[productData.pickUpState] || []}
                    value={productData.pickUpCity}
                    onChange={({ target }) => {
                        setProductData(prev => ({
                            ...prev,
                            pickUpCity: target.value
                        }));
                    }}
                />
            </div>

            {/* Drop Details */}
            <div className='flex flex-col md:flex-row justify-around gap-4 my-4'>
                <DropDownInput
                    labelClass="text-black text-[18px]"
                    label="Drop State"
                    name="dropState"
                    options={states}
                    value={productData.dropState}
                    onChange={({ target }) => {
                        const { value } = target;
                        setProductData(prev => ({
                            ...prev,
                            dropState: value,
                            dropCity: '' // Reset city when state changes
                        }));
                    }}
                />

                <DropDownInput
                    labelClass="text-black text-[18px]"
                    label="Drop City"
                    name="dropCity"
                    options={cityList[productData.dropState] || []}
                    value={productData.dropCity}
                    onChange={({ target }) => {
                        setProductData(prev => ({
                            ...prev,
                            dropCity: target.value
                        }));
                    }}
                />
            </div>

            <div className=' flex flex-col md:flex-row justify-around'>


                {/* Other Inputs */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                        // labelClass="text-white text-[13px]"
                        labelClass='text-[18px]'

                        label="Product Value Rupees"
                        name="value"
                        value={productData?.value}
                        onChange={handleChange}
                        placeholder="Value of Product in Rupees"
                        type="text"
                    />


                    <Input
                        // labelClass="text-white text-[13px]"

                        label="Product Weight"
                        labelClass='text-[18px]'
                        name="weight"
                        value={productData.weight}
                        onChange={handleChange}
                        placeholder="12 Kg"
                        type="text"
                    />

                </div>
            </div>
            <p className='text-red-600 bg-slate-100 rounded-full flex items-center justify-center  '><span className='font-bold'>*</span>Filling Every Fields is compulsary.</p>
            <div className=' flex flex-col md:flex-row justify-around items-center gap-4'>


                <div className='pt-5 '>
                    <p className='text-2xl font-light pl-0.5 '>Product description </p>
                    <textarea

                        className="bg-gray-200 p-2  w-full text-black outline-0"
                        rows="6.5"
                        name="description"
                        value={productData.description}
                        onChange={handleChange}
                    />


                </div>
                <div className='pt-10 flex-col self-start'>
                    <p className='text-black pb-2 pl-3 text-xl font-light'>Select Image</p>
                    <div className='flex  items-center justify-center pb-4 '>

                        <ImageInput
                            image={productData.image}
                            preview={productData.previewUrl}
                            setImage={(val) => setProductData(prev => ({ ...prev, image: val }))}
                            setPreview={(val) => setProductData(prev => ({ ...prev, previewUrl: val }))}
                            logo={<LuLuggage />} text="Product Image" />
                    </div>
                </div>
            </div>
            {(errors) && (<div className='flex items-center gap-2 text-[11px] font-medium text-amber-600 bg-amber-100 px-2 py-0.5 my-1 rounded'>
                <LuCircleAlert className='text-md' />{errors}
            </div>)}

            <button onClick={handleSubmit} className='btn-primary'>Submit</button>





        </div>
    )
}

export default ProductEditForm
