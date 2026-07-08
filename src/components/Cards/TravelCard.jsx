import { Trash2, Pencil } from 'lucide-react';
import React, { useContext, useState } from 'react';
import { TravelContext } from '../../context/TravelContextFile';
import { toast } from 'react-toastify';

const TravelCard = ({
  travellerId,
  _id,
  startDate,
  endDate,
  startAddress,
  endAddress,
  imageUrl,
  mode,
  travelDetails,
  status,
  alloted,
  setDataToDelete,
  setOpenDeleteModal,
  setOpenEditModal,
  setOpenLuggageModal,
  setLuggageModalData,
  setDataToEdit
}) => {
  const [btnDisable, setBtnDisable] = useState(false);


  const formatDate = (date) =>
    date
      ? new Date(date).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
      : '—';
  const { getLuggageByTravelId } = useContext(TravelContext);


  const handleClick = async (e) => {
    e.preventDefault();

    if (btnDisable) return; // Prevent multiple rapid clicks

    setBtnDisable(true);

    try {
      setLuggageModalData([]);

      const response = await getLuggageByTravelId(_id);

      if (!response.success) {
        toast.warn("Unable To Fetch Data. Check Your Internet Connection.");
        setBtnDisable(false);
        return;
      }

      const uniqueLuggageIds = new Set();
      const temporaryLuggageArray = response.matchedLuggage;

      temporaryLuggageArray?.forEach((item) => {
        if (item?.luggageId && !uniqueLuggageIds.has(item.luggageId)) {
          uniqueLuggageIds.add(item.luggageId);
        }
      });

      // Set the unique luggage once
      setLuggageModalData([...uniqueLuggageIds]);

      setOpenLuggageModal(true);
      toast.success("Get ready to carry the luggages");
    } catch (error) {
      console.log("Catch error in handleClick", error);
      toast.error("Error in fetching data sahib ji");
    } finally {
      setBtnDisable(false);
    }
  };


  const statusColors = {
    posted: 'bg-gray-300 text-gray-900',
    accepted: 'bg-yellow-100 text-yellow-800',
    ongoing: 'bg-green-100 text-green-700',
    completed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
  };









  const handleDeleteOne = async () => {

    setOpenDeleteModal(true);
    setDataToDelete(_id);

  }

  return (
    <div className="relative w-full rounded-[20px] p-4 shadow-md bg-white hover:shadow-lg transition duration-300 flex flex-col gap-2 hover:scale-102">

      {/* Action Icons - Top Right */}
      <div className="absolute top-3 right-3 flex gap-2 pr-5">
        {!alloted ? (<><Pencil
          className="text-gray-600 cursor-pointer hover:text-blue-600 transition"
          onClick={() => {
            setOpenEditModal((prev) => !prev);
            setDataToEdit({
              _id,
              travellerId,
              startDate,
              endDate,
              startAddress,
              endAddress,
              imageUrl,
              mode,
              travelDetails,
            });
          }}
          size={18}
        />
          <Trash2
            className="text-red-600 cursor-pointer hover:text-red-600 transition"
            onClick={handleDeleteOne}
            size={18}
          /></>) : <>
          <button
            className={`btn-small-light ${btnDisable ? 'opacity-50 cursor-not-allowed' : ''}`}
            onClick={handleClick}
            disabled={btnDisable}
          >
            {btnDisable ? "Loading..." : "Show my Luggages"}
          </button>


        </>}
      </div>

      {/* Header */}
      <div className="flex items-center gap-3">
        {imageUrl && (
          <img
            src={imageUrl}
            alt="Travel"
            className="w-16 h-16 rounded-lg object-cover border"
          />
        )}
        <div>
          <h2 className="text-lg font-semibold text-gray-800">{travellerId.name}</h2>
        </div>
      </div>

      {/* Dates */}
      <div className="text-xs text-gray-600 flex justify-between pr-5">
        <p>
          <span className="font-semibold">Start:</span> {formatDate(startDate)}
        </p>
        <p>
          <span className="font-semibold">End:</span> {formatDate(endDate)}
        </p>
      </div>

      {/* Locations */}
      <div className="text-xs text-gray-700">
        {startAddress?.city && (
          <p>
            <span className="font-semibold">Journey Start:</span>{' '}
            {startAddress.city}, {startAddress.state}
          </p>
        )}
        {endAddress?.city && (
          <p>
            <span className="font-semibold">Destination:</span>{' '}
            {endAddress.city}, {endAddress.state}
          </p>
        )}
      </div>

      {/* Mode and Details */}
      {(mode || travelDetails) && (
        <div className="text-xs text-gray-700 mt-1">
          {mode && (
            <p>
              <span className="font-semibold">Mode:</span> {mode}
            </p>
          )}
          {travelDetails && (
            <p>
              <span className="font-semibold">Details:</span> {travelDetails}
            </p>
          )}
        </div>
      )}

      {/* Status Badge - Bottom Right */}
      {status && (
        <div className="flex justify-end mt-2 pr-5">
          <span
            className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${statusColors[status] || 'bg-gray-100 text-gray-700'}`}
          >
            {status}
          </span>
        </div>
      )}
    </div>
  );
};

export default TravelCard;
