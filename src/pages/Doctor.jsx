import React, { useContext, useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Doctor = () => {
  const { speciality } = useParams();
  const { doctors } = useContext(AppContext);
  const [filterDoc, setFilterDoc] = useState([]);
  const [showFilter,setShowFilter] = useState(false);
  const navigate = useNavigate();

  const applyFilter = () => {
    if (speciality) {
      setFilterDoc(
        doctors.filter((doc) =>
          doc.speciality?.toLowerCase().includes(speciality.toLowerCase())
        )
      );
    } else {
      setFilterDoc(doctors);
    }
  };

  useEffect(() => {
    console.log(" Current speciality:", speciality);
    console.log(" Available doctors:", doctors);
    applyFilter();
  }, [doctors, speciality]);

  return (
    <div>
      <p className="text-shadow-gray-700">Browse Through doctors speciality.</p>
      <div className="flex flex-col sm:flex-row gap-6 mt-6 items-start">
        <button className={`py-1 px-3 border rounded text-sm transition-all sm:hidden ${showFilter ? 'bg-green-500 text-white ' : ''}`} onClick={()=>setShowFilter(prev=> !prev)}>Filters</button>
        {/* Sidebar */}
        <div className={`${showFilter ? 'flex' : 'hidden sm:flex'} flex flex-col gap-4 text-sm text-gray-700`}>

          <p
            onClick={() =>
              speciality?.toLowerCase() === "general physician".toLowerCase()
                ? navigate("/doctors")
                : navigate("/doctors/General Physician")
            }
            className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality==="General Physician" ? 'bg-indigo-300 text-black':''}`}
          >
            General Physician
          </p>
          <p
            onClick={() =>
              speciality?.toLowerCase() === "gynecologist".toLowerCase()
                ? navigate("/doctors")
                : navigate("/doctors/Gynecologist")
            }
            className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality==="Gynecologist" ? 'bg-indigo-300 text-black':''}`}
          >
            Gynecologist
          </p>
          <p
            onClick={() =>
              speciality?.toLowerCase() === "dermatologist".toLowerCase()
                ? navigate("/doctors")
                : navigate("/doctors/Dermatologist")
            }
            className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality==="Dermatologist" ? 'bg-indigo-300 text-black':''}`}
          >
            Dermatologist
          </p>
          <p
            onClick={() =>
              speciality?.toLowerCase() === "pediatrician".toLowerCase()
                ? navigate("/doctors")
                : navigate("/doctors/Pediatrician")
            }
            className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality==="Pediatrician" ? 'bg-indigo-300 text-black':''}`}
          >
            Pediatrician
          </p>
          <p
            onClick={() =>
              speciality?.toLowerCase() === "neurologist".toLowerCase()
                ? navigate("/doctors")
                : navigate("/doctors/Neurologist")
            }
            className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality==="Neurologist" ? 'bg-indigo-300 text-black':''}`}
          >
            Neurologist
          </p>
          <p
            onClick={() =>
              speciality?.toLowerCase() === "Gastroenterologist".toLowerCase()
                ? navigate("/doctors")
                : navigate("/doctors/Gastroenterologist")
            }
            className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality==="Gastroenterologist" ? 'bg-indigo-300 text-black':''}`}
          >
            Gastroenterologist
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="w-full grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4 gap-y-6">
          {filterDoc.map((item, index) => (
            <div
              onClick={() => navigate(`/appointments/${item._id}`)} // ✅ corrected path
              className="border border-green-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[10px] transition-all duration-300"
              key={index}
            >
              <img className="bg-green-200" src={item.image} alt="" />
              <div className="p-4">
                <div className="flex items-center gap-2 text-sm text-center text-blue-500">
                  <p className="w-2 h-2 bg-blue-500 rounded-full"></p>
                  <p>Available</p>
                </div>
                <p className="text-gray-900 text-lg font-medium ">
                  {item.name}
                </p>
                <p className="text-gray-900 text-sm">{item.speciality}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Doctor;
