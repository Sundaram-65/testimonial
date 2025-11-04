import React from "react";
import reviews from "./data";
import Testimonials from "./components/Testimonials";

function App() {
  return (
    <div className="flex flex-col justify-center items-center w-[100vw] h-[100vh] bg-gray-200">

      <div className="text-center ">
        <h1 className="text-4xl font-bold">Our Testimonials</h1>
         <div className="h-[4px] w-1/5 bg-violet-400 mt-1 mx-auto"></div>
         <Testimonials reviews={reviews}></Testimonials>
      </div>
   
    </div>
  );
}

export default App;
