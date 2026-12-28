import React, { useState } from "react";
import { patients as patientsData } from "../../assets2/assets2";
import AddPatient from "./AddPatient";

const Patient = () => {
  const [patients, setPatients] = useState(
    patientsData.map((p) => ({ ...p, accountStatus: "Pending" }))
  );

  const [filter, setFilter] = useState("All");
  const [showAddForm, setShowAddForm] = useState(false);

  // Met à jour le statut du patient
  const updateAccountStatus = (id, newStatus) => {
    setPatients((prev) =>
      prev.map((p) => (p._id === id ? { ...p, accountStatus: newStatus } : p))
    );
  };

  // Filtrer les patients
  const filteredPatients =
    filter === "All"
      ? patients
      : patients.filter((p) => p.accountStatus === filter);

  // Ajouter un nouveau patient
  const handleAddPatient = (newPatient) => {
    setPatients((prev) => [
      ...prev,
      { ...newPatient, accountStatus: "Pending" },
    ]);
    setShowAddForm(false);
  };

  // Afficher le formulaire d'ajout
  if (showAddForm) {
    return (
      <div className="p-6">
        <button
          onClick={() => setShowAddForm(false)}
          className="mb-4 bg-gray-800 text-white px-4 py-2 rounded"
        >
          ← Back
        </button>
        <AddPatient onAdd={handleAddPatient} />
      </div>
    );
  }

  return (
    <div className="p-8 bg-white rounded-lg shadow max-w-full">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Patients</h1>
        <button
          onClick={() => setShowAddForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700"
        >
          + Add Patient
        </button>
      </div>

      {/* FILTER BUTTONS */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex gap-3">
          <button
            className="px-3 py-1 rounded-md shadow-sm bg-gray-100 hover:bg-gray-200"
            onClick={() => setFilter("All")}
          >
            All
          </button>
          <button
            className="bg-green-50 text-green-700 px-3 py-1 rounded-md shadow-sm hover:bg-green-100 transition"
            onClick={() => setFilter("Active")}
          >
            Actifs
          </button>
          <button
            className="bg-red-50 text-red-700 px-3 py-1 rounded-md shadow-sm hover:bg-red-100 transition"
            onClick={() => setFilter("Inactive")}
          >
            Inactifs
          </button>
        </div>
        <p className="text-sm text-gray-600">{patients.length} patients</p>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto bg-white rounded-md max-w-full">
        <table className="min-w-max table-auto border-collapse mx-auto">
          <thead>
            <tr className="text-left">
              <th className="px-3 py-2 border-b">Image</th>
              <th className="px-3 py-2 border-b">ID</th>
              <th className="px-3 py-2 border-b">Name</th>
              <th className="px-3 py-2 border-b">Age</th>
              <th className="px-3 py-2 border-b">Gender</th>
              <th className="px-3 py-2 border-b">Phone</th>
              <th className="px-3 py-2 border-b">Address</th>
              <th className="px-3 py-2 border-b">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredPatients.map((patient) => (
              <tr key={patient._id} className="odd:bg-white even:bg-gray-50">
                {/* IMAGE */}
                <td className="px-3 py-2 border-b">
                  <img
                    src={patient.image}
                    alt={patient.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                </td>

                <td className="px-3 py-2 border-b">{patient._id}</td>
                <td className="px-3 py-2 border-b">{patient.name}</td>
                <td className="px-3 py-2 border-b">{patient.age}</td>
                <td className="px-3 py-2 border-b">{patient.gender}</td>
                <td className="px-3 py-2 border-b">{patient.phone}</td>
                <td className="px-3 py-2 border-b">{patient.address?.line2}</td>
                <td className="px-3 py-2 border-b">
                  {patient.accountStatus === "Pending" ? (
                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          updateAccountStatus(patient._id, "Active")
                        }
                        className="bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
                      >
                        Activate
                      </button>
                      <button
                        onClick={() =>
                          updateAccountStatus(patient._id, "Inactive")
                        }
                        className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
                      >
                        Deactivate
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() =>
                        updateAccountStatus(patient._id, "Pending")
                      }
                      className="bg-gray-600 text-white px-2 py-1 rounded hover:bg-gray-700"
                    >
                      Unactivate
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Patient;
