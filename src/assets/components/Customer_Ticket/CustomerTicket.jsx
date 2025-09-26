import Ticket from "./Ticket";

const CustomerTicket = ({ticketData, receiveData, clickData}) => {

    return (
        <div className="lg:p-3 space-y-4 lg:space-y-0 grid lg:grid-cols-2 grid-cols-1 lg:gap-4">
            {
               ticketData.length > 0 ? ticketData.map(ticket => <Ticket ticket={ticket} key={ticket.id} receiveData={receiveData}></Ticket> ): <h1 className="font-semibold text-4xl ">No Customer Ticket Available</h1>
            }
        </div>
    );
};

export default CustomerTicket;