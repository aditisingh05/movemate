import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { TravelContext } from '../../context/TravelContextFile';
import { toast } from 'react-toastify';

const ProductCard = ({
  _id,
  setOpenTravelModel,
  setModalData,
  sender,            // { name, _id }
  pickUpAddress,     // { city, state }
  dropAddress,       // { city, state }
  value,
  weight,
  description,
  updatedAt,
  onClick,
  setLuggageData,
}) => {
  const formattedDate = updatedAt
    ? new Date(updatedAt).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
    : '—';

  const { user } = useContext(AuthContext)
  const { filteredTravel } = useContext(TravelContext)
  const handleAccept = async () => {
    if (!user) {
      toast.warn("Please Login First");
      return;
    }
    else {
      try {

        const recivedData = await filteredTravel({
          startAddress: pickUpAddress,
          endAddress: dropAddress,
        })
        setOpenTravelModel(true);
        setModalData(recivedData);
        setLuggageData({
          _id,
          sender,            // { name, _id }
          pickUpAddress,     // { city, state }
          dropAddress,       // { city, state }
          value,
          weight,
          description,
          updatedAt,
        });
        return;

      } catch (error) {
        toast.error('SomeThing went wrong');
        return;
      }


    }


  }




  return (
    <div
      onClick={onClick}
      className="w-full h-full rounded-[50px] shadow-[0_-4px_12px_rgba(1,1,2,0.15)] p-6 hover:scale-105 transition-transform duration-300 cursor-pointer flex flex-col justify-between bg-white relative"
    >
      {/* Watermark */}
      <h1 className="absolute text-[4rem] font-bold text-black/5 -top-1.5 right-10 select-none pointer-events-none z-0">
        MOVEMATE
      </h1>

      {/* Sender Name */}
      {sender &&
        <h2 className="text-2xl font-light text-gray-700 mb-2">
          Sender: <span className="font-semibold text-black">{sender?.name}</span>
        </h2>
      }

      {/* Locations */}
      <div className="flex justify-between text-sm text-black gap-4 z-10">
        <div className="space-y-1">
          <p>
            <span className="font-semibold">Pickup:</span>{' '}
            {pickUpAddress?.city}, {pickUpAddress?.state}
          </p>
          <p>
            <span className="font-semibold">Drop:</span>{' '}
            {dropAddress?.city}, {dropAddress?.state}
          </p>
        </div>

        <div className="text-right space-y-1">
          <p>
            <span className="font-semibold">Updated:</span> {formattedDate}
          </p>
          <p>
            <span className="font-semibold">Weight:</span> {weight} kg
          </p>
          <p>
            <span className="font-semibold">Value:</span> ₹{value}
          </p>
        </div>
      </div>

      {/* Description */}
      {description && (
        <p className="text-xs text-gray-600 italic mt-4 z-10">{description}</p>
      )}
      <div className='self-end'>

        <button onClick={handleAccept} className='btn-small-light '>Accept me</button>
      </div>
    </div>
  );
};

export default ProductCard;
