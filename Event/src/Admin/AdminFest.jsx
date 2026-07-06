import React, { useState, useEffect } from "react";
import { FaTrash } from "react-icons/fa";

function AdminSerFest() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const bookingData = [
      {
        id: 1,
        event: "Diwali / Deepawali",
        client: "Sharma",
        date: "20 Feb 2026",
        status: "Conform",
        price: 5000,
      },
      {
        id: 2,
        event: "Dasara / Vijayadashami ",
        client: "Spark Movement",
        date: "25 Feb 2026",
        status: "Pending",
        price: 10000,
      },
      {
        id: 3,
        event: "Holi",
        client: "Suresh",
        date: "28 Feb 2026",
        status: "Conform",
        price: 3000,
      },
      {
        id: 4,
        event: "Ganesh Chaturthi",
        client: "Vikky kausal",
        date: "28 Feb 2026",
        status: "Cancelled",
        price: 2000,
      },
      {
        id: 5,
        event: "Christmas",
        client: "Aahan Pande",
        date: "28 Feb 2026",
        status: "Cancelled",
        price: 50000,
      },
      {
        id: 5,
        event: "Ramadan",
        client: "KY Makeup Academy",
        date: "28 Feb 2026",
        status: "Conform",
        price: 10000,
      },
    ];

    setEvents(bookingData);
  }, []);

  /*Table Functionality*/
  const deleteBooking = (id) => {
    const updated = events.filter((event) => event.id !== id);
    setEvents(updated);
  };

  const changeStatus = (id) => {
    const updated = events.map((event) =>
      event.id === id
        ? {
          ...event,
          status:
            event.status === "Pending"
              ? "Confirmed"
              : event.status === "Confirmed"
                ? "Cancelled"
                : "Pending",
         }
        : event
    );
    setEvents(updated);
  };

  const [festivals, setFestivals] = useState([
    { id: 1, title: "Diwali / Deepawali", img: "/Deepawali.jpg" },
    { id: 2, title: "Dasara / Vijayadashami", img: "/Dasara.jpg" },
    { id: 3, title: "Holi", img: "/Holi.jpg" },
    { id: 4, title: "Ganesh Chaturthi", img: "/Ganesha.jpg" },
    { id: 5, title: "Christmas", img: "/Christmas.jpg" },
    { id: 6, title: "Ramadan", img: "/Ramadan.jpg" },
  ]);

  const addFestival = () => {
    const newFestival = {
      id: festivals.length + 1,
      title: "New Festival",
      img: "Deepawali.jpg",
    };
    setFestivals([...festivals, newFestival]);
  };

  const deleteFestival = (id) => {
    const updated = festivals.filter((item) => item.id !== id);
    setFestivals(updated);
  };

  const updateFestival = (id) => {
    const updated = festivals.map((item) => item.id === id
      ? { ...item, title: item.title + " (Updated)" }
      : item
    );
    setFestivals(updated);
  };

  return (
    <div className="w-screen min-h-screen bg-gray-100 px-6 py-10">
      <button
        onClick={addFestival}
        className="border border-gray-800 bg-amber-600 text-black px-8 py-3 rounded-full mb-10">
        Add Festival
      </button>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {festivals.map((item) => (
          <div
            className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-56 object-cover" />

            <div className="p-6">
              <h3 className="text-xl font-semibold mb-4">
                {item.title}
              </h3>

              <div className="flex gap-3">
                <button
                  onClick={() => updateFestival(item.id)}
                  className="border border-black bg-green-600 text-white px-4 py-2 rounded-full" >
                  Update
                </button>

                <button
                  onClick={() => deleteFestival(item.id)}
                  className="border border-black bg-purple-600 text-white px-4 py-2 rounded-full">
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>


      {/*Table*/}
      <div className="bg-white rounded-2xl shadow-md p-6"/>
      <h2 className="text-xl font-semibold mb-4">
        Booking Management
      </h2>

      <table className="w-full text-left">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-3">Event</th>
            <th className="p-3">Client</th>
            <th className="p-3">Date</th>
            <th className="p-3">Status</th>
            <th className="p-3">Action</th>
          </tr>
        </thead>

        <tbody>
          {events.map((event) => (
            <tr key={event.id} className="border-b">
              <td className="p-3">{event.event}</td>
              <td className="p-3">{event.client}</td>
              <td className="p-3">{event.date}</td>

              <td
                onClick={() => changeStatus(event.id)}
                className={`p-3 cursor-pointer font-medium ${event.status === "Confirmed"
                  ? "text-green-600"
                  : event.status === "Pending"
                    ? "text-yellow-600"
                    : "text-red-600"
                  }`}
              >
                {event.status}
              </td>

              <td className="p-3">
                <button
                  onClick={() => deleteBooking(event.id)}
                  className="text-red-500"
                >
                  <FaTrash />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {events.length === 0 && (
        <p className="text-center text-gray-500 mt-4">
          No bookings available.
        </p>
      )}

    </div>
  );
}
export default AdminSerFest;