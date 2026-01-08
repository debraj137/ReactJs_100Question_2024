import { useState } from "react";

function ReconciliationExample(){
    const [items, setItems]= useState(['item1','item2','item3','item4']);
    function addItem(){
        setItems([...items, `item${items.length + 1}`])
    }
    return (
        <div>
            <button onClick={addItem}>Add Item</button>
            <ul>
                {items.map((item, index)=>(
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    )
}

export default ReconciliationExample