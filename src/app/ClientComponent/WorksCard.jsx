import Image from "next/image";
import { steps } from "../../../public/works";



export default function WorksCard() {
  return (
    <section className=" py-16">
      <div className="w-10/12 mx-auto px-4">

        {/* Title */}
        <h2 className="text-2xl font-semibold text-gray-800 mb-8">
          How it Works
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item) => {
            
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl text-black p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-lg  mb-4">
                  {/* <Icon size={22}  /> */}
                  <img src="https://i.ibb.co.com/s9pYtDpP/booking-Icon.png" alt=""  className="text-gray-700"/>
                  
                </div>

                <h3 className="font-semibold text-gray-800 mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
