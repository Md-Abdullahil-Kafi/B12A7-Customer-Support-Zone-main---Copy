import CustomerTicket from "./Customer_Ticket/CustomerTicket";
import ResolveStatus from "./Resolve_Status/ResolveStatus";
import TaskStatus from "./Task_Status/TaskStatus";

const MainContent = ({ticketData, receiveData, progressData, taskHandlerData, resolvedTask}) => {

    return (
        <div className="lg:w-11/12 p-3 mx-auto grid lg:grid-cols-12 gap-3">
            <main className="lg:col-span-9">
                <h1 className="font-bold p-1">Customer Tickets</h1>
                <CustomerTicket ticketData={ticketData} receiveData={receiveData}></CustomerTicket>
            </main>
            <aside className="lg:col-span-3 mb-6">
                <h1 className="font-bold p-2">Task Status</h1>
                <TaskStatus progressData={progressData} taskHandlerData={taskHandlerData}></TaskStatus>
                <h1 className="font-bold p-2">Resolved Task</h1>
                <ResolveStatus resolvedTask={resolvedTask}></ResolveStatus>
            </aside>
        </div>
    );
};

export default MainContent;