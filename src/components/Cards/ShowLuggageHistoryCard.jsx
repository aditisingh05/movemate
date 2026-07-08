import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { PaymentContext } from "../../context/PaymentContextFile";

const ShowLuggageHistoryCard = ({
  item, index,
  setModelLuggageData,
  modelLuggageData,
  openLuggageModel,
  setOpenLuggageModel,
  openDeleteModel,
  setOpenDeleteModel,
  deletingData,
  setDeletingData,
  showDelete,
  showEdit
}) => {
  const {
    _id,
    senderId,
    receiverName,
    status,
    value,
    weight,
    imageUrl,
    pickUpAddress,
    dropAddress,
    paymentStatus,
    updatedAt
  } = item;

  const [isDeleteLuggage, setIsDeleteLuggage] = useState(false);
  const { user } = useContext(AuthContext);
  const {handleLuggagePayment}= useContext(PaymentContext)
  const [showDeleteEdit, setShowDeleteEdit] = useState(true);

  useEffect(() => {
    if (user?._id === senderId?._id && status === 'posted') {
      setShowDeleteEdit(true);
    } else {
      setShowDeleteEdit(false);
    }
  }, [user, senderId, status]);
  console.log(status)
  const handleDeleteClick = () => {
    setOpenDeleteModel(true);
    setDeletingData(item);
  };

  const handlePayment= async ()=>{
    try{  
      console.log("goto luggage payment req order")
      const response = await handleLuggagePayment({luggageId:_id,amount:100});
        console.log("response ------>>>>>",
          response
        )


    }catch(error){
      console.log("ERROR in the cathc");

    }

  }





  return (
    <div className="w-full relative my-6 bg-white shadow-md rounded-2xl p-4 flex flex-col sm:flex-row gap-4 items-start mx-auto border">
      {/* Index */}
      <div className="text-xl sm:mt-2">{index + 1} <span className="text-4xl">.</span></div>

      {/* Action buttons */}
      {showDeleteEdit ? (
        <div className="absolute top-3 right-3 flex flex-col sm:flex-row gap-2">
          <button onClick={() => { setOpenLuggageModel(true); setModelLuggageData(item); }} className="btn-small-light">
            Edit
          </button>
          <button onClick={handleDeleteClick} className="btn-small-light">
            Delete
          </button>
        </div>
      ) : (<>
        {paymentStatus==='paid'?<><div className="absolute top-3 right-3">
          <div className="bg-green-500 px-4 py-0.5 rounded-full"  >Paid</div>
        </div></>:
        <div className="absolute top-3 right-3">
        <button className="btn-small-light" onClick={handlePayment}>Pay Now</button>
        </div>
      }
      </>
      )}

      {/* Luggage Image */}
      <img
        src={imageUrl || null}
        alt="Luggage"
        className="w-28 h-28 sm:w-32 sm:h-32 object-cover rounded-xl border"
      />

      {/* Details */}
      <div className="flex-1 space-y-2">
        <div className="text-base sm:text-lg font-semibold text-gray-800">
          Status: <span className="capitalize">{status}</span>
        </div>
        <div className="text-sm sm:text-base text-gray-600">
          {senderId && (
            <>
              <strong>Sender:</strong> {senderId.name} <br />
            </>
          )}
          {receiverName && (
            <>
              <strong>Receiver:</strong> {receiverName} <br />
            </>
          )}
          <strong>Value:</strong> ₹{value} <br />
          <strong>Weight:</strong> {weight} Kg <br />

          <div className="flex justify-between items-center text-xs font-light mt-2">
            <p className="">Last Updated:</p>
            <p>{new Date(updatedAt).toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShowLuggageHistoryCard;
