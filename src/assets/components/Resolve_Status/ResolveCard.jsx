import React from 'react';

const ResolveCard = ({data}) => {
    return (
        <div className='shadow-lg bg-[#E0E7FF] w-full p-5 rounded-sm'>
            <h1 className='font-bold'>{data.title}</h1>
        </div>
    );
};

export default ResolveCard;