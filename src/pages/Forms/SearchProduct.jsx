import { motion } from 'framer-motion';
import { useContext, useRef, useState } from 'react';
import ReverseMoveMate from '../../components/Animations/ReverseMoveMate';
import DropDownInput from '../../components/inputs/DropDownInput';
import Input from '../../components/inputs/Input';
import AppLayout from '../../components/Layout/AppLayout';
import CardCollection from '../../components/ProvideCards/CardCollection';
import { sampleData } from '../../utils/data';
import { cityList, states } from '../../utils/helper';
import { toast } from 'react-toastify';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import { LuggageContext } from '../../context/LuggageContextFile';
import VibratingTiltingDiv from '../../components/Animations/VibratingTiltingDiv';
import LoadingPage from '../../components/Layout/Loading';
import { LuCircleAlert } from 'react-icons/lu';

const SearchProduct = () => {
    const [startDate, setStartDate] = useState('');
    const [startCity, setStartCity] = useState('Patna');
    const [endCity, setEndCity] = useState('Dhanbad');
    const [loading, setLoading] = useState(false)
    const [startState, setStartState] = useState('Bihar');
    const [endState, setEndState] = useState('Jharkhand');
    const [message, setMessage] = useState('')
    const [cardsToShow, setCardsToShow] = useState([]);
    const resultRef = useRef(null);



    const validateInputs = () => {
        if (!startState.trim()) {
            setMessage("Please select a valid Start State.");
            return false;
        }
        if (!startCity.trim()) {
            setMessage("Please select a valid Start City.");
            return false;
        }
        if (!endState.trim()) {
            setMessage("Please select a valid End State.");
            return false;
        }
        if (!endCity.trim()) {
            setMessage("Please select a valid End City.");
            return false;
        }


        setMessage('');
        return true;
    };


    const { getAllLuggages, allLuggages, filteredLuggages } = useContext(LuggageContext)
    const [show, setShow] = useState(false)

    const handleCheck = async () => {
        if (!validateInputs()) return;

        try {
            setLoading(true);
            setShow(true);

            let data = await filteredLuggages({
                endAddress: {
                    city: endCity,
                    state: endState,
                },
                startAddress: {
                    city: startCity,
                    state: startState,
                },
            });

            data = data || [];
            setCardsToShow(data);
            toast.success("Product Fetched successfully!");

            // Scroll down if mobile screen
            if (window.innerWidth < 768) {
                setTimeout(() => {
                    resultRef.current?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            }

        } catch (error) {
            console.error("Error fetching product:", error);
            toast.error("Failed to fetch product. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div className="sm:flex md:flex min-h-screen mb-[10%] w-screen bg-gray-50 ">
            {/* Left side - Form (1/3) */}
            <motion.div

                initial={{ opacity: 1, x: -500 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1.5 }}

                className="md:w-1/3 border-12 border-gray-400   p-10 flex flex-col justify-center gap-1 bg-gray-950/80  mx-4 my-10  rounded-[40px] shadow-[0_-4px_12px_rgba(1,1,1,0.15)] max-h-screen hover:bg-gray-900/80">
                <h2 className="text-2xl  pt-1 md:text-4xl font-thin text-blue-100 text-center">
                    Search Available Product
                </h2>

                <DropDownInput
                    labelClass='text-[13px] font-light text-white'

                    label="Start State"
                    options={states}
                    value={startState}
                    onChange={({ target }) => {
                        setStartState(target?.value);
                        setStartCity('');
                    }}
                    width="w-64"
                />

                <DropDownInput
                    labelClass='text-[13px] font-light text-white'
                    label="Start City"
                    options={cityList?.[startState] || []}
                    value={startCity}
                    onChange={({ target }) => setStartCity(target?.value)}
                    width="w-64"
                />

                <DropDownInput
                    labelClass='text-[13px] font-light text-white'

                    label="End State"

                    options={states}
                    value={endState}
                    onChange={({ target }) => {
                        setEndState(target?.value);
                        setEndCity('');
                    }}
                    width="w-64"
                />

                <DropDownInput
                    labelClass='text-[13px] font-light text-white'

                    label="End City"
                    options={cityList?.[endState] || []}
                    value={endCity}
                    onChange={({ target }) => setEndCity(target?.value)}
                    width="w-64"
                />
                <div className=''>
                    <Input label="Start Date" type="date" labelClass='text-sm font-medium text-white' />



                </div>
                {(message) && (<div className='flex items-center gap-2 text-[11px] font-medium text-amber-600 bg-amber-100 px-2 py-0.5 my-1 rounded'>
                    <LuCircleAlert className='text-md' />{message}
                </div>)}
                <div className='pb-10 flex items-center justify-center'>

                    <button className='btn-secondary' onClick={handleCheck} >Check</button>
                </div>
            </motion.div>



            {/* Right side - Animation (2/3) */}




            {show ? (<>
                {loading ? (
                    <div className='w-full'>
                        <LoadingPage />
                    </div>

                ) : (<div ref={resultRef} className=' md:w-2/3 px-10  '>
                        <div className=' hidden md:block px-60 mt-10 self-center-safe '>

                            <VibratingTiltingDiv>

                                <ReverseMoveMate
                                    textSize="text-s"
                                    classStyle=" flex  flex-col items-center justify-center w-[20rem] rounded-[20px] bg-yellow-400 shadow-[0_-4px_12px_rgba(0,0,0,0.15)] px-6"
                                />
                            </VibratingTiltingDiv>
                        </div>

                        <div className=' w-full '>

                    <CardCollection data={cardsToShow} type='Product' detail='for your Search 😴'/>
                        </div>
                    {/* </CardCollection > */}
                </div >)}


            </>) :

                <motion.div



                    className="w-2/3    flex flex-col items-center justify-center md:gap-10 px-10 py-16">

                    <div className="self-start text-6xl md:text-8xl font-thin ">Search For</div>
                    <div className="self-start text-6xl md:text-8xl font-thin ">Available Product</div>

                    <motion.div
                        initial={{ opacity: 1, x: 500 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.5 }}
                        className='max-w-screen md:self-start pt-4 '
                    >

                        <ReverseMoveMate textSize='text-7xl' classStyle='hidden lg:flex flex-col items-center justify-center w-[42rem] rounded-[50px] h-48 bg-yellow-400 shadow-[0_-4px_12px_rgba(0,0,0,0.15)] px-6' />
                    </motion.div>
                </motion.div>

            }

        </motion.div >
    );
};

// export default SearchProduct;
export default AppLayout()(SearchProduct) 
