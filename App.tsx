import React, { useState } from 'react';
import type { Sport, Gender, Age } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import SelectionScreen from './components/SelectionScreen';
import CustomizationScreen from './components/CustomizationScreen';
import EditingScreen from './components/EditingScreen';
import CardResult from './components/CardResult';

type AppState = 'selection' | 'customization' | 'editing' | 'result';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('selection');

  // State for user selections from the first screen
  const [sport, setSport] = useState<Sport>('football');
  const [gender, setGender] = useState<Gender>('male');
  const [age, setAge] = useState<Age>('adult');

  // State for the images
  const [baseImageUrl, setBaseImageUrl] = useState<string>(''); // Image from AI
  const [finalImageUrl, setFinalImageUrl] = useState<string>(''); // Image after user edits

  const handleStart = (selectedSport: Sport, selectedGender: Gender, selectedAge: Age) => {
    setSport(selectedSport);
    setGender(selectedGender);
    setAge(selectedAge);
    setAppState('customization');
  };
  
  const handleCreationComplete = (url: string) => {
    setBaseImageUrl(url);
    setAppState('editing');
  };

  const handleEditingComplete = (url: string) => {
    setFinalImageUrl(url);
    setAppState('result');
  };

  const handleReset = () => {
    setBaseImageUrl('');
    setFinalImageUrl('');
    setAppState('selection');
  };
  
  const handleBackToSelection = () => {
    setAppState('selection');
  };
  
  const handleBackToCustomization = () => {
    setAppState('customization');
  };

  const renderContent = () => {
    switch (appState) {
      case 'selection':
        return <SelectionScreen onStart={handleStart} />;
      case 'customization':
        return <CustomizationScreen sport={sport} gender={gender} age={age} onFinish={handleCreationComplete} onBack={handleBackToSelection} />;
      case 'editing':
        return <EditingScreen baseImageUrl={baseImageUrl} onFinish={handleEditingComplete} onBack={handleBackToCustomization} />;
      case 'result':
        return <CardResult imageUrl={finalImageUrl} onReset={handleReset} />;
      default:
        return <SelectionScreen onStart={handleStart} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-900 font-sans text-gray-200">
      <Header />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
