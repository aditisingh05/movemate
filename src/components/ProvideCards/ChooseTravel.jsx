import React, { useContext, useState } from 'react'
import PaymentTravelcard from '../Cards/PaymentTravelcard'
import { PaymentContext } from '../../context/PaymentContextFile'
import { toast } from 'react-toastify'

const ChooseTravel = ({
    luggageData, modalData, setOpenTravelModel


}) => {

    const [choosedTravel, setChoosedTravel] = useState(null)
    const {collateralPayment}=useContext(PaymentContext)
    // const handlePayment
    const handleOrder = async (id) => {
        try{

            
            const data={
                luggageId:luggageData._id,
                travelId:id,
                amount:luggageData.value,
            }
            const response=await collateralPayment(data);
            
            
            toast.success('Order valid response');
            return;

            
        }catch(error){
            console.log(error,'Error Happened in payment order')
        }

    }




    return (
        <div>
            {modalData.map((item, index) => (
                <PaymentTravelcard handleOrder={handleOrder} setChoosedTravel={setChoosedTravel} data={item} />
            ))}



        </div>
    )
}

export default ChooseTravel