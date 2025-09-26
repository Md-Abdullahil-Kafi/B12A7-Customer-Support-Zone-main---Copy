const Progress = ({progress, resolved}) => {
  return (
    <div className="w-11/12 mx-auto lg:flex space-y-3 lg:space-y-0 gap-5 my-12 justify-between">
      <div className="relative bg-linear-76 from-[#632EE3] to-[#9F62F2] w-full rounded-sm  text-center text-white overflow-hidden">
        <div className="lg:flex justify-between hidden">
          <img
            className="h-full"
            src="https://i.ibb.co/Zz0fstKZ/vector1.png"
            alt=""
          />
          <img
            className="transform scale-x-[-1]"
            src="https://i.ibb.co/Zz0fstKZ/vector1.png"
            alt=""
          />
        </div>
        <div className=" lg:absolute lg:top-[35%] lg:right-[43%] py-7 lg:py-0">
          <h1>In-Progress</h1>
          <h1 className="font-semibold text-6xl">{progress}</h1>
        </div>
      </div>
      <div className="relative bg-linear-to-r from-[#54CF68] to-[#00827A] w-full rounded-sm  text-center text-white overflow-hidden">
        <div className=" lg:flex hidden justify-between">
          <img
            className="h-full"
            src="https://i.ibb.co/Zz0fstKZ/vector1.png"
            alt=""
          />
          <img
            className="transform scale-x-[-1]"
            src="https://i.ibb.co/Zz0fstKZ/vector1.png"
            alt=""
          />
        </div>
        <div className="lg:absolute lg:top-[35%] lg:right-[43%] py-7 lg:py-0">
          <h1>Resolved</h1>
          <h1 className="font-semibold text-6xl">{resolved}</h1>
        </div>
      </div>
    </div>
  );
};

export default Progress;
