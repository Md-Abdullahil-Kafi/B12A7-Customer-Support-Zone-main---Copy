import React from 'react';

const TaskCard = ({data, taskHandlerData}) => {
    const taskHandler = ()=>{
        taskHandlerData(data);
    }
    return (
        <div className='p-4 bg-white rounded-sm shadow-lg'>
            <h1 className='font-semibold pb-2'>{data.title}</h1>
            <button onClick={taskHandler} className='w-full py-3 btn bg-[#02A53B] text-white'>Complete</button>
        </div>
    );
};

export default TaskCard;