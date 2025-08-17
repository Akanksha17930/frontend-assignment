import React, { useState } from "react";
import { InputField } from "./components/InputField";
import { DataTable } from "./components/DataTable";

interface User {
  id: number;
  name: string;
  email: string;
}

const sampleData: User[] = [
  { id: 1, name: "Alice", email: "alice@mail.com" },
  { id: 2, name: "Bob", email: "bob@mail.com" },
  { id: 3, name: "Charlie", email: "charlie@mail.com" },
];

function App() {
  const [name, setName] = useState("");

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Demo</h1>

      <InputField
        label="Name"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        helperText="Type your name here"
        clearable
      />

      <DataTable
        data={sampleData}
        columns={[
          { key: "id", title: "ID", dataIndex: "id", sortable: true },
          { key: "name", title: "Name", dataIndex: "name", sortable: true },
          { key: "email", title: "Email", dataIndex: "email" },
        ]}
        selectable
        onRowSelect={(rows) => console.log("Selected:", rows)}
      />
    </div>
  );
}

export default App;
