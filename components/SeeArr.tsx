"use client"
import { useState } from "react";

export default function(value: string[]) {
const [selected, setSelected] = useState<string>(value[0]);
    return (
            <div>
    <label htmlFor="Valutes">
          <select 
      value={selected} 
      onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelected(e.target.value)}
    >
      {value.map((item, index) => (
        <option key={index} value={item}>
          {item}
        </option>
      ))}
    </select>
      </label>
    </div>
    )
}