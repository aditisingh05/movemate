import React from 'react';

const Modals = ({
    children,
    isOpen,
    onClose,
    title,
    hideHeader,
    showActionBtn,
    actionBtnIcon = null,
    actionBtnText,
    onActionClick,
}) => {
    if (!isOpen) return null;

    return (
        <div className='fixed inset-0 z-70 flex justify-center items-center bg-black/50 overflow-y-auto mt-4'>
            {/* Modal Container */}
            <div className='relative flex flex-col bg-white shadow-lg rounded-[30px] overflow-hidden max-w-[90%]  max-h-[90%]'>
                {/* Background top extension (like a 20px face) */}
                <div className='h-[20px] bg-white w-full'></div>

                {/* Modal Header */}
                {!hideHeader && (
                    <div className='flex items-center justify-between px-6 py-4 border-b border-gray-200'>
                        <h3 className='text-lg font-medium text-gray-900'>{title}</h3>
                        {showActionBtn && (
                            <button className='btn-small-light mr-4' onClick={onActionClick}>
                                {actionBtnIcon}
                                {actionBtnText}
                            </button>
                        )}
                    </div>
                )}

                {/* Close Button */}
                <button
                    type='button'
                    className='text-gray-400 bg-transparent hover:bg-gray-200  hover:text-gray-900 rounded-lg text-sm w-8 h-8 flex justify-center items-center absolute top-3 right-3'
                    onClick={onClose}
                >
                    <svg
                        className='w-3 h-3'
                        aria-hidden='true'
                        xmlns='http://www.w3.org/2000/svg'
                        fill='none'
                        viewBox='0 0 14 14'
                    >
                        <path
                            stroke='currentColor'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth='2'
                            d='M1 1l12 12M13 1L1 13'
                        />
                    </svg>
                </button>

                {/* Modal Body */}
                <div className='overflow-y-auto custom-scrollbar p-6'>
                    {children}
                </div>
            </div>
        </div>
    );
};

export default Modals;
