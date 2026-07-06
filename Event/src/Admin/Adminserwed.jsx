import React, { useState, useEffect } from "react";
import { FaTrash } from "react-icons/fa";

function AdminSerWed() {

  // ---------------- STATE ----------------
  const [events, setEvents] = useState([]);

  // ---------------- INITIAL DATA ----------------
  useEffect(() => {
    const bookingData = [
      {
        id: 1,
        event: "Wedding Ceremony",
        client: "Priya Sharma",
        date: "20 Feb 2026",
        status: "Confirmed",
        price: 150000,
      },
      {
        id: 2,
        event: "Corporate Meetup",
        client: "ajith",
        date: "25 Feb 2026",
        status: "Pending",
        price: 100000,
      },
      {
        id: 3,
        event: "Birthday Party",
        client: "Rahul Verma",
        date: "28 Feb 2026",
        status: "Cancelled",
        price: 50000,
      },
    ];

    setEvents(bookingData);
  }, []);

  // ---------------- FUNCTIONS ----------------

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

  // ---------------- SERVICE DATA ----------------

  const Admin = [
    { title: "Houseboat Wedding Kerala", img: "/Services1.jpg" },
    { title: "Stage Decoration Kochi", img: "/Services6.jpg" },
    { title: "Wedding Cars", img: "/Services2.jpg" },
    { title: "Wedding Dance Kerala", img: "/Services3.jpg" },
    { title: "Live Streaming Services", img: "/Services4.jpg" },
    { title: "Bridal Makeup", img: "/Services5.jpg" },
  ];

  return (
    <div className=" min-h-screen bg-gray-100 p-6 w-[170vh]">

      {/* ---------------- SERVICES SECTION ---------------- */}
      <h1 className="text-3xl font-bold mb-6">Admin Services</h1>

      <button className=" bg-amber-600 text-black px-8 py-3 rounded-full mb-8">
        Add Service
      </button>

      <section className="mb-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {Admin.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-4">
                  {item.title}
                </h3>
                <div className="flex gap-3">
                  <button className="bg-green-600 text-white px-4 py-2 rounded-full">
                    Update
                  </button>
                  <button className="bg-purple-600 text-white px-4 py-2 rounded-full">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- BOOKINGS TABLE ---------------- */}

      <div className="bg-white rounded-2xl shadow-md p-6">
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
                  className={`p-3 cursor-pointer font-medium ${
                    event.status === "Confirmed"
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

    </div>
  );
}

export default AdminSerWed;