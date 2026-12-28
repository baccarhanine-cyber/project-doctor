import React, { useState } from 'react';
import Sidebar from '../../components/secretaire/Sidebar';
import Appointment from '../../components/secretaire/Appointment';
import Patient from '../../components/secretaire/Patient';
import OverView from '../../components/secretaire/OverView';


const HomeSecretary = () => {
  const [activeSection, setActiveSection] = useState('');

  const renderSection = () => {
    switch (activeSection) {
      case 'OverView':
        return <OverView />
      case 'appointments':
        return <Appointment />;  // plus besoin de doctorId
      case 'patients':
        return <Patient />;
      default:
        return <OverView />;
    }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      <div className="flex-1 p-8">
        {renderSection()}
      </div>
    </div>
  );
};

export default HomeSecretary;
