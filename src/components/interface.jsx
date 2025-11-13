export default function Interface({calculatedTip, total, people, handleResetBtn}) {

    const returnCurrencyAmt = (amt) => {
        return new Intl.NumberFormat('en-US',
        { style: 'currency', currency: 'USD' }).format(amt);
    }

    const tipPerPerson = calculatedTip && people > 0 ? calculatedTip / people : 0;
    
    const totalPerPerson = total && people > 0 ? total / people : 0;

    return (
        <div className="interface">
            <div className="tip-amount-container">
                <div>
                    <label htmlFor="total-label">Tip Amount</label>
                    <label htmlFor="sub-label">/ person</label>
                </div>
                <p className="tip-amount">{returnCurrencyAmt(tipPerPerson)}</p>
            </div>
            
            <div className="tip-amount-container">
                <div>
                    <label htmlFor="total-label">Total</label>
                    <label htmlFor="sub-label">/ person</label>
                </div>
                <p className="tip-amount">{returnCurrencyAmt(totalPerPerson)}</p>
            </div>
            {
                total ? (<button type="button" className="reset-button" onClick={handleResetBtn} value="Reset">RESET</button>) 
                : (<button type="button" className="reset-button" value="Reset" disabled>RESET</button>)
            }
        </div>
    )
}