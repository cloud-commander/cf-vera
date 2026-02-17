import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Footer } from "./Footer";

describe("Footer Component", () => {
  it("renders correctly and handles demo clicks", () => {
    render(<Footer />);
    expect(screen.getAllByText(/Vera Financial/i)[0]).toBeInTheDocument();

    // Find a link and click it
    const link = screen.getByText(/Privacy Policy/i);
    fireEvent.click(link);
    // Success means no crash as handleDemoClick preventDefault is called
  });
});
