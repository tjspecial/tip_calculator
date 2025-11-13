export default function Body({ bill, setBill, tip, setTip,
                                people, setPeople 
                            }) {

        const handleSelectedTip = (e) => {
            setTip(+e.target.value);
        }
    

    return (
        <>
            <form>
                <div className="bill-container">
                    <div className="bill-error-container">
                        <label htmlFor="bill">Bill</label>
                        <p className="error-message">  </p>
                    </div>
                    <img src="icon-dollar.svg" alt="dollar-icon" className="dollar" />
                    <input 
                        type="number"  id="bill" 
                        name="bill" className="bill-input" 
                        placeholder="0" min="0" inputMode="decimal" 
                        onChange={(e) => setBill(+e.target.value)}  required 
                    />
                </div>
                
                <p className="selectTip">Select Tip%</p>
                
                <div className="tip-options-container">
                    <input type="radio" onInput={handleSelectedTip} id="tip1" name="tip" className="tip-radio" value="5" />
                    <label htmlFor="tip1" className="tip-label">5%</label>
                    
                    <input type="radio" onInput={handleSelectedTip} id="tip2" name="tip" className="tip-radio" value="10" />
                    <label htmlFor="tip2" className="tip-label">10%</label>

                    <input type="radio" onInput={handleSelectedTip} id="tip3" name="tip" className="tip-radio" value="15" />
                    <label htmlFor="tip3" className="tip-label">15%</label>

                    <input type="radio" onInput={handleSelectedTip} id="tip4" name="tip" className="tip-radio" value="25" />
                    <label htmlFor="tip4" className="tip-label">25%</label>

                    <input type="radio" onInput={handleSelectedTip} id="tip5" name="tip" className="tip-radio" value="50" />
                    <label htmlFor="tip5" className="tip-label">50%</label>

                    <input type="number"  name="tip" onChange={handleSelectedTip} id="customTip" className="custom-tip" placeholder="Custom" />
                </div>

                <div className="people-container">
                    <label htmlFor="people">Number of People</label>
                    <p className="error-message">  </p>
                </div>
                
                <div className="people-input-container">
                    <img src="icon-person.svg" alt="person-icon" className="person" />
                    <input 
                        type="number" id="people" 
                        name="people" className="people-input"  
                        placeholder="0" min="0" 
                        onChange={(e) => setPeople(+e.target.value)} required 
                    />
                </div>
            </form>
        </>
    )
}
