import { useState } from "react";
import StepsItem from "./StepsItem";
export default function StepCard() {
    const [open, setOpen] = useState(false);
    
    
    return (
        <>
            <div className="bg-white w-full h-fit mr-5 ml-5 rounded-lg shadow-lg border-radius-lg p-6">
                <div className="flex justify-between items-start ">
                    <div>
                        <p className="text-black font-bold text-lg mb-1">Step 1/4</p>
                        <h2 className=" text-black text-xl font-bold mr-3.5 ">Cost identification</h2>
                        <p className="text-gray-500 text-sm mt-1">Identify and categorize the various costs influencing margins.</p>
                    </div>
                    <div className="text-right">
                        <p className="text-gray-500 text-sm mt-2">4 Prompts | 5 mins</p>
                        
                        <button className="text-gray-600 bg-blue-200 rounded-xl border px-6 py-3" onClick={() => setOpen(!open)}>{open ? "^" : "Get started"}</button>
                    </div>
                </div>
                {open && (
                    <>
                        <p className="text-black text-sm mt-4 leading-relaxed">
                            Identify and categorize the various costs influencing margins. Costs are usually categorized as variable costs (which increase directly with an increase in sales or revenue – for example raw material costs for production), semi-variable costs (which increase with sales too, but not as linearly. For example – manpower costs for some services heavy business) and fixed costs (which are not linked to the volume of products/sales/revenue directly. For example – headquarter administration costs).
                        </p>
                        
                        <div className=" mt-5 border-t pt-4">
                            <div className="flex justify-between items-center mt-2 ">
                                <div>
                                    <p className="text-xs text-gray-400">
                                        Question 1 out of 4
                                    </p>
                                    
                                    <h3 className="font-medium text-gray-900">What are the primary components of variable & semi-variable costs impacting gross margins?</h3>
                                    
                                    <div className="mt-4 space-y-2">
                                        <StepsItem title="How do I connect this to my business context?" content="Costs that increase directly with an increase in sales or revenue, such as raw material costs for production." />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </>
    );
}


