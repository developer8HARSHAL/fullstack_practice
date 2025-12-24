// import React from "react";

// const Child=(button)=>{

//     console.log("child_rendering")


//     return(
//         <>
//         <button className="h-10 w-30 bg-red-300" onClick={()=>console.log("rendering")}>child</button>
//         </>
//     )

// }

// export default React.memo(Child);


import React from "react";

function Child({ onSelect }) {
  console.log("Item rendered");
  return <button onClick={onSelect}>Select Item</button>;
}

export default React.memo(Child)