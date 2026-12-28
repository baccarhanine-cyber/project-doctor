import React, { useState } from 'react';
import { appointments as appointmentsData } from '../../data/appointmentsData';

const OverView = () => {
  const [appointments, setAppointments] = useState(appointmentsData);

  // Fonction pour obtenir la date d'aujourd'hui au format YYYY-MM-DD
  const getTodayDate = () => {
    return new Date().toISOString().split('T')[0];
  };

  // Today's appointments: rendez-vous d'aujourd'hui avec status upcoming
  const todayAppointments = appointments.filter(a => 
    a.date === getTodayDate() && a.status === "upcoming"
  );

  // Upcoming appointments: tous les rendez-vous upcoming (aujourd'hui et futurs)
  const upcomingAppointments = appointments.filter(a => 
    a.status === "upcoming"
  );

  const renderAppointmentsTable = (appointmentsList, title, emptyMessage) => (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
        <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">
          {appointmentsList.length} appointments
        </span>
      </div>
      {appointmentsList.length === 0 ? (
        <p className="text-gray-500 bg-gray-50 p-6 rounded-lg text-center">{emptyMessage}</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg border border-gray-200 shadow-sm">
          <table className="min-w-full table-auto border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-3 border-b text-left font-medium text-gray-700">ID</th>
                <th className="px-6 py-3 border-b text-left font-medium text-gray-700">Patient</th>
                <th className="px-6 py-3 border-b text-left font-medium text-gray-700">Doctor</th>
                <th className="px-6 py-3 border-b text-left font-medium text-gray-700">Date</th>
                <th className="px-6 py-3 border-b text-left font-medium text-gray-700">Time</th>
                <th className="px-6 py-3 border-b text-left font-medium text-gray-700">Type</th>
                {/* Colonne Actions supprimée */}
              </tr>
            </thead>
            <tbody>
              {appointmentsList.map(apt => (
                <tr key={apt.id} className="odd:bg-white even:bg-gray-50 hover:bg-gray-100 transition-colors">
                  <td className="px-6 py-4 border-b align-middle font-mono text-sm">{apt.id}</td>
                  <td className="px-6 py-4 border-b align-middle font-medium">{apt.patientName}</td>
                  <td className="px-6 py-4 border-b align-middle text-gray-600">{apt.doctorName}</td>
                  <td className="px-6 py-4 border-b align-middle">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      apt.date === getTodayDate() 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {apt.date}
                    </span>
                  </td>
                  <td className="px-6 py-4 border-b align-middle font-mono">{apt.time}</td>
                  <td className="px-6 py-4 border-b align-middle">
                    <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded-full text-xs">
                      {apt.type}
                    </span>
                  </td>
                  {/* Cellule Actions supprimée */}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  return (
    <div>
      {/* Cartes de statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold mb-2">Today's appointments</h3>
          <p className="text-3xl font-bold text-blue-600">{todayAppointments.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold mb-2">Upcoming appointments</h3>
          <p className="text-3xl font-bold text-green-600">{upcomingAppointments.length}</p>
        </div>
      </div>

      {/* Liste des rendez-vous d'aujourd'hui */}
      {renderAppointmentsTable(
        todayAppointments,
        "Today's Appointments",
        "No appointments scheduled for today."
      )}

      {/* Liste des rendez-vous à venir */}
      {renderAppointmentsTable(
        upcomingAppointments,
        "Upcoming Appointments",
        "No upcoming appointments scheduled."
      )}
    </div>
  );
};

export default OverView;