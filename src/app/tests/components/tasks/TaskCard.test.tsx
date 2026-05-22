import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Task } from "@/app/interfaces/Task";
import TaskCard from "@/app/components/task/TaskCard";

const mockTask: Task = {
  _id: "1",
  title: "Estudar TypeScript",
  description: "Revisar generics",
  done: false,
  createdAt: "2024-01-01",
};

const defaultProps = {
  task: mockTask,
  onToggle: jest.fn(),
  onDelete: jest.fn(),
  onEdit: jest.fn(),
};

beforeEach(() => jest.clearAllMocks());

describe("TaskCard", () => {
  it("renders task title and description", () => {
    render(<TaskCard {...defaultProps} />);

    expect(screen.getByText("Estudar TypeScript")).toBeInTheDocument();
    expect(screen.getByText("Revisar generics")).toBeInTheDocument();
  });

  it("shows correct aria-label when task is pending", () => {
    render(<TaskCard {...defaultProps} />);

    expect(
      screen.getByRole("button", { name: "Marcar como concluída" }),
    ).toBeInTheDocument();
  });

  it("shows correct aria-label when task is done", () => {
    render(<TaskCard {...defaultProps} task={{ ...mockTask, done: true }} />);

    expect(
      screen.getByRole("button", { name: "Marcar como pendente" }),
    ).toBeInTheDocument();
  });

  it("calls onToggle when status button is clicked", async () => {
    const user = userEvent.setup();
    render(<TaskCard {...defaultProps} />);

    await user.click(
      screen.getByRole("button", { name: "Marcar como concluída" }),
    );

    expect(defaultProps.onToggle).toHaveBeenCalledTimes(1);
  });

  it("calls onEdit when edit button is clicked", async () => {
    const user = userEvent.setup();
    render(<TaskCard {...defaultProps} />);

    await user.click(screen.getByRole("button", { name: /editar task/i }));

    expect(defaultProps.onEdit).toHaveBeenCalledTimes(1);
  });

  it("calls onDelete when delete button is clicked", async () => {
    const user = userEvent.setup();
    render(<TaskCard {...defaultProps} />);

    await user.click(screen.getByRole("button", { name: /deletar task/i }));

    expect(defaultProps.onDelete).toHaveBeenCalledTimes(1);
  });
});
