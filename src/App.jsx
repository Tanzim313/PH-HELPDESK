import { useState } from "react";
import Toggles_Btns from "./Toggles_Btns";


const fetchIssues = async () =>{
    const result = await fetch();
    return result.json();
};

function App() {

  const [toggleStatus, setToggleStatus] = useState("All");
 
  console.log(toggleStatus);
  return (
    <div>
    <div className="grid grid-cols-3 gap-4 p-4 my-60 text-white">
       <div className="flex flex-col justify-center items-center border-2 rounded-b-md h-[250px] bg-amber-400 container mx-auto">
          
            <h1 className="font-bold text-2xl">Pending</h1>
            <p className="font-extrabold">0</p>
          
       </div>
       <div className="flex flex-col justify-center items-center border-2 rounded-b-md h-[250px] bg-amber-400 container mx-auto">
          
            <h1 className="font-bold text-2xl">Submitted</h1>
            <p className="font-extrabold">0</p>
        
       </div>
       <div className="flex flex-col justify-center items-center border-2 rounded-b-md h-[250px] bg-amber-400 container mx-auto">
          
            <h1 className="font font-bold text-2xl">Reviewed</h1>
            <p className="font-extrabold">0</p>
      
       </div>
    </div>


      <div className="text-amber-50 flex flex-row justify-end p-4 font-bold ">
        <Toggles_Btns 
        toggleStatus={toggleStatus}
        setToggleStatus={setToggleStatus}
        />
      </div>


  </div>

  );
}

export default App
