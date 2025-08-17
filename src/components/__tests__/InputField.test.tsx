import { render, screen, fireEvent } from "@testing-library/react";
import { InputField } from "../InputField";

describe("InputField Component", () => {
  it("renders label and placeholder", () => {
    render(<InputField label="Username" placeholder="Enter name" />);
    expect(screen.getByText("Username")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Enter name")).toBeInTheDocument();
  });

  it("shows error message when invalid", () => {
    render(
      <InputField
        label="Email"
        placeholder="Enter email"
        invalid
        errorMessage="Invalid email"
      />
    );
    expect(screen.getByText("Invalid email")).toBeInTheDocument();
  });

  it("calls onChange when typing", () => {
    const handleChange = jest.fn();
    render(<InputField label="Name" onChange={handleChange} />);
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "Alice" },
    });
    expect(handleChange).toHaveBeenCalled();
  });
});
