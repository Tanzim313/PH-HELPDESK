const Toggles_Btns =({toggleStatus,setToggleStatus})=>{
    const btns=["All","Pending","Submitted","Reviewed"];

    console.log(toggleStatus);
    return(
        <div>
            {btns.map((btn,ind)=>{
                console.log(btn);
                console.log(ind)
                return(
                    <button 
                    key={ind}
                    className={`${ind == 0 && "min-w-[80px]" } 
                    ${ind != 0 && "min-w-[100px]"} 
                    toggle-btn 
                        ${toggleStatus == btn && "!bg-purple-500 !text-white"}
                        `}
                    onClick={()=> setToggleStatus("btn")}
                    >

                        {btn}

                    </button>
                );
            }
            
            )}
        </div>
    )
}

export default Toggles_Btns
