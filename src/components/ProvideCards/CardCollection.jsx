import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { getRandomDirectionVariant } from '../../utils/helper';
import ProductCard from '../Cards/ProductCard';
import Modals from '../Modals'
import ChooseTravel from './ChooseTravel';
import { Link } from 'react-router-dom';
const AppleCardsCarouselDemo = ({ data, children, type, detail }) => {
    console.log(data, 'dadadadadadadaddadadadaaaaaaaaaata here')
    const dataToShow = Array.isArray(data) ? data : [];


    const [openTravelModel,setOpenTravelModel]=useState(false);
    const [modalData,setModalData]=useState([]);
    const [luggageData,setLuggageData]=useState(null);

    const cardVariants = useMemo(
        () => dataToShow.map(() => getRandomDirectionVariant()),
        [dataToShow.length]
    );
    return (<>

        {children}


        {dataToShow.length === 0 ? (<>
            <div>
                <div className='h-30'></div>
                <div className="self-start text-8xl font-thin ">Currently, </div>
                <div className="self-start text-8xl font-thin ">no available {type}</div>
                <div className="self-start text-8xl font-thin ">{detail} </div>
            </div>


        </>) : (
            <>



                <motion.div
                    className="flex flex-col  px-6 py-10 gap-5  border-1 cursor-pointer max-h-screen p-4 shadow-2xl text-black bg-slate-100  overflow-y-auto  rounded-3xl scrollbar-hide my-10 "
                >

                    {dataToShow.map((item, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants[0]}
                            initial="hidden"
                            animate="visible"

                        >
                            <ProductCard {...item} setLuggageData={setLuggageData} setOpenTravelModel={setOpenTravelModel} setModalData={setModalData} />
                        </motion.div>
                    ))}
                </motion.div>

                        <div>
                            <Modals isOpen={openTravelModel}  onClose={()=>setOpenTravelModel(false) } title='Choose Travel'>
                                {modalData?<ChooseTravel setOpenTravelModel={setOpenTravelModel} luggageData={luggageData} modalData={modalData} />:<div>
                                    
                                    No data Saved 
                                    <p>Please Save </p>
                                    <Link to='/travel-services'>Go to Save Travel Details</Link>

                                </div>}
                            </Modals>
                        </div>

            </>
        )}
    </>
    );
}

export default AppleCardsCarouselDemo