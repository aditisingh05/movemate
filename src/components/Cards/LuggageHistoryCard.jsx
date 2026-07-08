import React, { useContext, useEffect, useState } from 'react';
import ShowLuggageHistoryCard from './ShowLuggageHistoryCard';
import Modals from '../Modals';
import CustomFadeInOut from '../Animations/CustomFadeInOut';
import ProductEditForm from '../../pages/Forms/ProductEditForm';
import { toast } from 'react-toastify';
import { LuggageContext } from '../../context/LuggageContextFile';
import { AuthContext } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

const LuggageHistoryCard = () => {
    const [openLuggageModel, setOpenLuggageModel] = useState(false);
    const [modelLuggageData, setModelLuggageData] = useState({});
    const [openDeleteModel, setOpenDeleteModel] = useState(false);
    const [deletingData, setDeletingData] = useState(null);
    const { deleteLuggage, getLuggagesByUser, myAllLuggages } = useContext(LuggageContext);
    const { user } = useContext(AuthContext);

    const handleDelete = async () => {
        try {
            const id = deletingData._id;
            const response = await deleteLuggage(id);

            if (response?.success) {
                toast.success('Deleted Successfully');
                window.location.reload();
            } else {
                toast.error('Error In deletion');
            }

            setOpenDeleteModel(false);
        } catch (error) {
            toast.error('Data Not found');
            setOpenDeleteModel(false);
            console.log(error.message);
            return;
        }
        return;
    };

    useEffect(() => {
        getLuggagesByUser();
    }, [user]);

    return (
        <div className="bg-gray-100 min-h-screen px-6 py-10">
            <h1 className="text-4xl text-center font-semibold underline mb-10">Luggage History</h1>

            <div className="rounded-3xl shadow-inner border bg-white p-6 mx-auto w-full max-w-7xl max-h-[75vh] overflow-y-auto scrollbar-hide space-y-6">
                {myAllLuggages.length > 0 ? <>{myAllLuggages?.map((item, index) => (
                    <ShowLuggageHistoryCard
                        key={index}
                        index={index}
                        item={item}
                        setModelLuggageData={setModelLuggageData}
                        modelLuggageData={modelLuggageData}
                        openLuggageModel={openLuggageModel}
                        setOpenDeleteModel={setOpenDeleteModel}
                        setDeletingData={setDeletingData}
                        setOpenLuggageModel={setOpenLuggageModel}
                    />
                ))}</> : <div className="flex items-center justify-between bg-white rounded-xl p-4">
                    <p className="text-lg font-semibold text-black">No Luggages Yet</p>
                    <Link
                        to="/product-service"
                        className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition duration-300"
                    >
                        Add one
                    </Link>
                </div>

                }
            </div>

            {/* Delete Confirmation Modal */}
            <Modals isOpen={openDeleteModel} onClose={() => setOpenDeleteModel(false)} hideHeader>
                <div className="p-6 flex flex-col gap-4 items-center text-center">
                    <h2 className="text-xl font-semibold text-red-600">Are you sure?</h2>
                    <p className="text-gray-600">This action cannot be undone.</p>
                    <div className="flex justify-center gap-4 mt-6">
                        <button
                            onClick={() => setOpenDeleteModel(false)}
                            className="px-4 py-2 rounded-full bg-gray-200 hover:bg-gray-300 text-black font-medium transition"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleDelete}
                            className="px-4 py-2 rounded-full bg-red-500 hover:bg-red-600 text-white font-semibold transition"
                        >
                            Delete
                        </button>
                    </div>
                </div>
            </Modals>

            {/* Edit Luggage Modal */}
            <Modals isOpen={openLuggageModel} onClose={() => setOpenLuggageModel(false)} hideHeader>
                <div className="px-6 py-4 bg-white rounded-xl">
                    <CustomFadeInOut>
                        <ProductEditForm
                            data={modelLuggageData}
                            openLuggageModel={openLuggageModel}
                            setOpenLuggageModel={setOpenLuggageModel}
                        />
                    </CustomFadeInOut>
                </div>
            </Modals>
        </div>
    );
};

export default LuggageHistoryCard;
