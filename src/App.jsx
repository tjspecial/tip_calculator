import { useState, useEffect } from 'react';
import './App.css'
import Body from './components/body.jsx'
import Interface from './components/interface.jsx'

function App() {
  
  const [bill, setBill] = useState("");
  const [tip, setTip] = useState("");
  const [people, setPeople] = useState("");
  const [calculatedTip, setCalculatedTip] = useState(0);
  const [total, setTotal] = useState(0);
  
  useEffect(() => {
    console.table({bill, people, tip})
    if(bill > 0 && people > 0 && tip > 0){
      setCalculatedTip(bill * (tip / 100));
      setTotal(calculatedTip + bill);
    }
  }, [bill, people, tip])  

  const handleResetBtn = (e) => {
    setBill("");
    setTip("");
    setPeople("");
    setCalculatedTip(0);
    setTotal(0);
  }

  return (
    <>
      <div className="logo-container">
        <img src="logo.svg" alt="logo" />
      </div>
      
      <div className="body-interface-section"> 
        <Body
          bill={bill}
          setBill={setBill}
          tip={tip}
          setTip={setTip}
          people={people}
          setPeople={setPeople}
        />
        <Interface 
          calculatedTip={calculatedTip}
          total={total}
          people={people}
          handleResetBtn={handleResetBtn}
        />

      </div>    
    </>
  )
}

export default App
