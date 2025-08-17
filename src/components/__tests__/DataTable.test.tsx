import { render, screen, fireEvent } from "@testing-library/react";
import { DataTable } from "../DataTable";

interface User {
  id: number;
  name: string;
  email: string;
}

const sampleData: User[] = [
  { id: 1, name: "Alice", email: "alice@mail.com" },
  { id: 2, name: "Bob", email: "bob@mail.com" },
];

const columns = [
  { key: "id", title: "ID", dataIndex: "id", sortable: true },
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "email", title: "Email", dataIndex: "email" },
];

describe("DataTable Component", () => {
  it("renders table headers", () => {
    render(<DataTable data={sampleData} columns={columns} />);
    expect(screen.getByText("ID")).toBeInTheDocument();
    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByText("Email")).toBeInTheDocument();
  });

  it("renders data rows", () => {
    render(<DataTable data={sampleData} columns={columns} />);
    expect(screen.getByText("Alice")).toBeInTheDocument();
    expect(screen.getByText("Bob")).toBeInTheDocument();
  });

  it("calls onRowSelect when row checkbox clicked", () => {
    const handleSelect = jest.fn();
    render(
      <DataTable
        data={sampleData}
        columns={columns}
        selectable
        onRowSelect={handleSelect}
      />
    );
    fireEvent.click(screen.getAllByRole("checkbox")[0]);
    expect(handleSelect).toHaveBeenCalled();
  });
});
