import { useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import LandingPage from './components/LandingPage';

function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="flex ">
      <Sidebar/>
      <LandingPage/>
    </main>
  );
}

export default App;
