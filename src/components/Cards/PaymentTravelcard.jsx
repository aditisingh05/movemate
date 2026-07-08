import React from 'react';

const PaymentTravelCard = ({ data, setChoosedTravel, handleOrder }) => {
  if (!data) return <div>No travel data provided.</div>;


  console.log(data, ' datatafaatatadatd')

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-3xl p-6 mt-10 border border-gray-300 flex flex-col md:flex-row gap-6">
      {/* Left: Image */}
      {data.imageUrl && (
        <div className="w-full md:w-1/2">
          <img
            src={data.imageUrl}
            alt="Travel"
            className="w-full h-64 object-cover rounded-2xl"
          />
        </div>
      )}

      {/* Right: Details */}
      <div className="w-full md:w-1/2 flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Travel Summary</h2>

          <div className="space-y-2 text-gray-700">
            <p><strong>Start Date:</strong> {data.startDate}</p>
            <p><strong>End Date:</strong> {data.endDate}</p>
            <p><strong>Mode:</strong> {data.mode}</p>
            <p><strong>From:</strong> {data.startAddress.city}, {data.startAddress.state}</p>
            <p><strong>To:</strong> {data.endAddress.city}, {data.endAddress.state}</p>
            {data.travelDetails && (
              <p><strong>Details:</strong> {data.travelDetails}</p>
            )}
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-6">
          <button
            onClick={() => {  handleOrder(data._id) }}
            className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition duration-200 w-full md:w-auto"
          >
            Proceed To Pay
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentTravelCard;
