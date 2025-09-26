import React from 'react';
import ResolveCard from './ResolveCard';

const ResolveStatus = ({resolvedTask}) => {
    return (
        <div className='space-y-4'>
              {
              resolvedTask.length > 0 ? resolvedTask.map((data, index) => <ResolveCard data={data} key={index}></ResolveCard>):<p>No resolved tasks yet.</p>
             }
        </div>
    );
};

export default ResolveStatus;