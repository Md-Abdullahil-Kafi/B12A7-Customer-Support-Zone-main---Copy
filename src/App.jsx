import Footer from "./assets/components/Footer"
import Navbar from "./assets/components/Navbar"
import Progress from "./assets/components/Progress"
import MainContent from "./assets/components/MainContent"
import { ToastContainer, toast } from 'react-toastify';
import { use, Suspense, useState } from "react"

 const fetchTickets = async()=>{
    const res = await fetch("tickets.json")
    return res.json();
  }
  const promiseData = fetchTickets();
  

  function App() {
  const allTicketData = use(promiseData);
  const [ticketData, setTicketData]=useState(allTicketData)
  const [progressData, setProgressData]=useState([])
  const [resolvedTask, setResolvedTask] = useState([])
  const [progress, setProgress] = useState(0)
  const [resolved, setResolved] = useState(0)
  
  
  
  const receiveData = (data)=>{
  const alreadyExists = progressData.some(item => item.id === data.id);
  if (alreadyExists) {
    toast("This ticket is already in-progress!");
    return;
  }
  data.status = "In-progress";
  setProgress(progress + 1);
  toast(`Ticket in-Progress`);
  setProgressData((prevData) => [...prevData, data]);
  const resData = ticketData.filter(elem => data.id != elem.id);
  setTicketData([data, ...resData]);
}

const taskHandlerData = (data)=>{
  setResolved(resolved + 1);
  setProgress(progress - 1);
  const resData = progressData.filter(elem => data.id != elem.id);
  setProgressData(resData);
  const oldData = ticketData.filter(elem => data.id != elem.id);
  setTicketData([...oldData]);
  setResolvedTask((prevData) => [...prevData, data]);
  toast(`Ticket Resolved!`);
}


  return (
    <div className="bg-gray-100">
     <Navbar></Navbar>
     <Progress progress={progress} resolved={resolved}></Progress>
     <Suspense fallback={`Loading...`}>
     <MainContent progressData={progressData} ticketData={ticketData} receiveData={receiveData} taskHandlerData={taskHandlerData} resolvedTask={resolvedTask}></MainContent>
     </Suspense>
     <Footer></Footer>
     <ToastContainer />
    </div>
  )
}

export default App
