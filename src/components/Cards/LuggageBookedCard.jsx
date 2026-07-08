import React from 'react';

const LuggageBookedCard = ({ item }) => {
  if (!item) return null;

  const {
    imageUrl,
    status,
    weight,
    value,
    pickUpAddress,
    dropAddress,
    description,
    updatedAt
  } = item;

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-lg border p-4 flex gap-4 my-6">
      {/* Image Section */}
      <img
        src={imageUrl}
        alt="Luggage"
        className="w-32 h-32 object-cover rounded-xl border"
      />

      {/* Details Section */}
      <div className="flex-1 space-y-1 text-gray-800">
        <div className="text-lg font-semibold capitalize">
          Status: <span className="text-blue-600">{status}</span>
        </div>

        <div className="text-sm">
          <strong>Weight:</strong> {weight} Kg <br />
          <strong>Value:</strong> ₹{value} <br />
          <strong>Description:</strong> {description}
        </div>

        <div className="grid grid-cols-2 gap-4 mt-2 text-sm">
          <div>
            <h4 className="font-medium">Pick-up Address:</h4>
            {pickUpAddress?.city}, {pickUpAddress?.state} <br />
            <span className="text-xs text-gray-500">Pincode: {pickUpAddress?.pincode}</span>
          </div>
          <div>
            <h4 className="font-medium">Drop Address:</h4>
            {dropAddress?.city}, {dropAddress?.state} <br />
            <span className="text-xs text-gray-500">Pincode: {dropAddress?.pincode}</span>
          </div>
        </div>

        <div className="text-right text-xs text-gray-500 mt-2">
          Last Updated: {new Date(updatedAt).toLocaleString()}
        </div>
      </div>
    </div>
  );
};

export default LuggageBookedCard;
