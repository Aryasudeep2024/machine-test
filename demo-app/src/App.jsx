import Sidebar from "./components/Sidebar"; 
import StepCard from "./components/StepCard";

export default function App() {
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex justify-center pt-6">
        <StepCard />
      </div>
    </div>
     
    
  );
}