import React, { useState } from 'react';
import { appointments as appointmentsData } from '../../data/appointmentsData';

const Appointment = () => {
  const [appointments, setAppointments] = useState(appointmentsData);
  const [filter, setFilter] = useState("All");

  const setAppointmentStatus = (id, status) => {
    setAppointments(prev =>
      prev.map(a =>
        a.id === id ? { ...a, status } : a
      )
    );
  };

  const filteredAppointments = filter === "All"
    ? appointments.filter(a => a.status === "upcoming")
    : appointments.filter(a => a.status === filter.toLowerCase()); // confirmed / canceled

  return (
    <div className="p-8 bg-white rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-6">Appointments</h1>

      <div className="mb-6 flex items-center gap-4">
        <button onClick={() => setFilter("All")} className="px-3 py-1 rounded-md shadow-sm bg-gray-100 hover:bg-gray-200">
          All
        </button>
        <button onClick={() => setFilter("confirmed")} className="bg-green-50 text-green-700 px-3 py-1 rounded-md shadow-sm hover:bg-green-100 transition">
          Confirmed
        </button>
        <button onClick={() => setFilter("canceled")} className="bg-red-50 text-red-700 px-3 py-1 rounded-md shadow-sm hover:bg-red-100 transition">
          Canceled
        </button>
      </div>

      {filteredAppointments.length === 0 ? (
        <p className="text-gray-600">No appointments available.</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-md">
          <table className="min-w-full table-auto border-collapse">
            <thead>
              <tr className="text-left">
                <th className="px-6 py-3 border-b">ID</th>
                <th className="px-6 py-3 border-b">Patient</th>
                <th className="px-6 py-3 border-b">Doctor</th>
                <th className="px-6 py-3 border-b">Date</th>
                <th className="px-6 py-3 border-b">Time</th>
                <th className="px-6 py-3 border-b">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredAppointments.map(apt => (
                <tr key={apt.id} className="odd:bg-white even:bg-gray-50">
                  <td className="px-6 py-4 border-b align-middle">{apt.id}</td>
                  <td className="px-6 py-4 border-b align-middle">{apt.patientName}</td>
                  <td className="px-6 py-4 border-b align-middle">{apt.doctorName}</td>
                  <td className="px-6 py-4 border-b align-middle">{apt.date}</td>
                  <td className="px-6 py-4 border-b align-middle">{apt.time}</td>
                  <td className="px-6 py-4 border-b align-middle">
                    {apt.status === "upcoming" ? (
                      <div className="flex gap-2">
                        <button
                          onClick={() => setAppointmentStatus(apt.id, "confirmed")}
                          className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
                        >
                          Confirm
                        </button>
                        <button
                          onClick={() => setAppointmentStatus(apt.id, "canceled")}
                          className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setAppointmentStatus(apt.id, "upcoming")}
                        className="bg-gray-600 text-white px-3 py-1 rounded hover:bg-gray-700 transition"
                      >
                        Unconfirm
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Appointment;
