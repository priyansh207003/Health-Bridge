import React, { useState, useContext, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const RelatedDoctors = ({ speciality, docId }) => {
  const { doctors } = useContext(AppContext);
  const navigate = useNavigate();
  const [reldoc, setRelDoc] = useState([]);

  useEffect(() => {
    if (doctors.length > 0 && speciality) {
      const doctorsData = doctors.filter(
        (doc) => doc.speciality === speciality && doc._id !== docId
      );
      setRelDoc(doctorsData);
    }
  }, [doctors, speciality, docId]);

  return (
    <div className="flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10">
      <h1 className="text-3xl font-bold">Top Doctors to Consult</h1>
      <p className="sm:w-1/3 text-center text-sm">
        Simply browse through our extensive list of top doctors to find the
        right care for you.
      </p>
      <div className="w-full grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-6 pt-5 gap-y-6 px-3 sm:px-0">
        {reldoc.slice(0, 5).map((item, index) => (
          <div
            onClick={() => {navigate(`/appointments/${item._id}`); scrollTo(0, 0);}}
            className="border border-green-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[10px] transition-all duration-300"
            key={index}
          >
            <img className="bg-green-200" src={item.image} alt={item.name} />
            <div className="p-4">
              <div className="flex items-center gap-2 text-sm text-center text-blue-500">
                <p className="w-2 h-2 bg-blue-500 rounded-full"></p>
                <p>Available</p>
              </div>
              <p className="text-gray-900 text-lg font-medium">{item.name}</p>
              <p className="text-gray-900 text-sm">{item.speciality}</p>
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={() => {
          navigate("/doctors");
          scrollTo(0, 0);
        }}
        className="bg-green-500 text-white font-medium px-12 py-3 rounded-full mt-10 hover:scale-105 transition-all duration-300 hover:outline-green-800"
      >
        View More
      </button>
    </div>
  );
};

export default RelatedDoctors;
