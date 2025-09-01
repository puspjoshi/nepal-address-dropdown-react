import { Routes, Route } from "react-router-dom";
import AddressForm from './components/AddressForm'
import ThankYou from "./components/ThankYou";
import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<AddressForm />} />
      <Route path="/thank-you" element={<ThankYou />} />
    </Routes>
  )
}

export default App