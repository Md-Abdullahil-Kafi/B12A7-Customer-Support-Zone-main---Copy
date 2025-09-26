import React from 'react';
import TaskCard from './TaskCard';

const TaskStatus = ({progressData, taskHandlerData}) => {
    return (
        <div className='space-y-3'>
            {
                progressData.length > 0 ? progressData.map((data, index) => <TaskCard data={data} key={index} taskHandlerData={taskHandlerData}></TaskCard>):<p>Select a ticket to add to Task Status</p>
            }
        </div>
    );
};

export default TaskStatus;