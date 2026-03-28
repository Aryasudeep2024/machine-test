import { useState }from "react";    
export default function StepsItem({title,content})
{
    const[open,setOpen]=useState(false);
    const[selected,setSelected]=useState(null);

    return(
        <div className="mt-3> ">
            <div className="flex justify-between items-center " onClick={()=>setOpen(!open)}>
                <span className=" text-blue-800 text-sm">{title}</span>
                <span className="text-gray-500">{open? "-": "+"}</span>
        </div>
{open && (
    <div className="mt-3 bg-blue-50 p-4 rounded-md space-y-3">
        <div onClick={()=>setSelected(1)} className={`p-3 rounded-md border cursor-pointer ${selected===1?"border-blue-500 bg-white" :"bg-white"}`}>
            <p className="text-gray-700 text-sm">{content}</p>
        </div>
        <div className="flex gap-4 mt-2">
            <button className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm">Accept</button>
            <button className="bg-gray-300 text-gray-700 px-4 py-1 rounded-full text-sm">Reject</button>
        </div>
    </div>
)}
</div>
    );
}