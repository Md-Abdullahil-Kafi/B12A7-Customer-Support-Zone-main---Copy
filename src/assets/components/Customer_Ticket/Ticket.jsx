import React from 'react';
import { CiCalendar } from "react-icons/ci";

const Ticket = ({ticket, receiveData }) => {
    
    const handleData = ()=>{
        receiveData(ticket);
    }
    return (
        <div onClick={handleData} className='space-y-2 bg-white p-4 rounded-sm shadow-lg'>
            <div className='flex justify-between '>
                <h1 className='font-bold'>{ticket.title}</h1>
                <div className={`flex justify-between items-center gap-1 px-3 py-1 rounded-2xl
                ${ticket.status == "Open"
                    ? "bg-green-100" 
                    :"bg-amber-100"}`}>
                    <div className={`h-4 w-4 rounded-full ${ticket.status == "Open" ? "bg-green-500":"bg-amber-500"}`}></div>
                    <h1 className={`font-semibold  `}>{ticket.status}</h1>
                </div>
            </div>
            <p className='text-[#627382] text-[18px]'>{ticket.description}</p>
            <div className='font-semibold flex justify-between'>
                <div className='lg:flex gap-4'>
                    <p className='text-[#627382]'>{ticket.id}</p>
                    <p className='text-green-400'>{ticket.priority}</p>
                </div>
                <div className='lg:flex gap-4'>
                    <p className='text-[#627382]'>{ticket.customer}</p>
                    <p className='text-[#627382] flex items-center'><CiCalendar /> {ticket.createdAt}</p>
                </div>
            </div>
        </div>
    );
};

export default Ticket;