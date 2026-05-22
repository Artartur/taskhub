import { renderHook, act, waitFor } from "@testing-library/react";
import * as taskService from "@/app/services/task.service";
import { useTasks } from "@/app/hooks/useTasks";

jest.mock("@/app/services/task.service");

const mockTasks = [
  {
    _id: "1",
    title: "Task pendente",
    description: "Desc 1",
    done: false,
    createdAt: "2024-01-01",
  },
  {
    _id: "2",
    title: "Task concluída",
    description: "Desc 2",
    done: true,
    createdAt: "2024-01-02",
  },
];

beforeEach(() => {
  jest.clearAllMocks();
  jest.spyOn(taskService, "getTasks").mockResolvedValue(mockTasks);
});

describe("useTasks", () => {
  it("loads tasks on mount", async () => {
    const { result } = renderHook(() => useTasks());

    await waitFor(() => {
      expect(result.current.tasks).toEqual(mockTasks);
    });
  });

  it("calculates total completed tasks correctly", async () => {
    const { result } = renderHook(() => useTasks());

    await waitFor(() => {
      expect(result.current.completed).toBe(1);
    });
  });

  it("filters tasks by title", async () => {
    const { result } = renderHook(() => useTasks());
    await waitFor(() => expect(result.current.tasks).toHaveLength(2));

    act(() => result.current.setSearch("pendente"));

    expect(result.current.filteredTasks).toHaveLength(1);
    expect(result.current.filteredTasks[0].title).toBe("Task pendente");
  });

  it("filters tasks by done status", async () => {
    const { result } = renderHook(() => useTasks());
    await waitFor(() => expect(result.current.tasks).toHaveLength(2));

    act(() => result.current.setStatusFilter("done"));

    expect(result.current.filteredTasks).toHaveLength(1);
    expect(result.current.filteredTasks[0].done).toBe(true);
  });

  it("filters tasks by pending status", async () => {
    const { result } = renderHook(() => useTasks());
    await waitFor(() => expect(result.current.tasks).toHaveLength(2));

    act(() => result.current.setStatusFilter("pending"));

    expect(result.current.filteredTasks).toHaveLength(1);
    expect(result.current.filteredTasks[0].done).toBe(false);
  });

  it("returns all tasks when filter is 'all'", async () => {
    const { result } = renderHook(() => useTasks());
    await waitFor(() => expect(result.current.tasks).toHaveLength(2));

    act(() => {
      result.current.setStatusFilter("done");
      result.current.setStatusFilter("all");
    });

    expect(result.current.filteredTasks).toHaveLength(2);
  });

  it("adds task on successful create", async () => {
    const { result } = renderHook(() => useTasks());
    await waitFor(() => expect(result.current.tasks).toHaveLength(2));

    const newTask = {
      _id: "3",
      title: "Nova task",
      description: "Desc",
      done: false,
      createdAt: "2024-01-03",
    };

    act(() => result.current.handleSuccess(newTask));

    expect(result.current.tasks).toHaveLength(3);
    expect(result.current.tasks).toContainEqual(newTask);
  });

  it("replaces task on successful edit", async () => {
    const { result } = renderHook(() => useTasks());
    await waitFor(() => expect(result.current.tasks).toHaveLength(2));

    act(() => result.current.handleEdit(mockTasks[0]));

    const updatedTask = { ...mockTasks[0], title: "Título atualizado" };
    act(() => result.current.handleSuccess(updatedTask));

    const task = result.current.tasks.find((t) => t._id === "1");
    expect(task?.title).toBe("Título atualizado");
    expect(result.current.tasks).toHaveLength(2);
  });

  it("removes task on successful delete", async () => {
    jest.spyOn(taskService, "deleteTask").mockResolvedValue(undefined);
    const { result } = renderHook(() => useTasks());
    await waitFor(() => expect(result.current.tasks).toHaveLength(2));

    await act(async () => result.current.handleDelete("1"));

    expect(result.current.tasks).toHaveLength(1);
    expect(result.current.tasks[0]._id).toBe("2");
  });

  it("opens modal when openModal is called", async () => {
    const { result } = renderHook(() => useTasks());
    await act(async () => {});

    act(() => result.current.openModal());

    expect(result.current.isModalOpen).toBe(true);
  });

  it("closes modal and clears editingTask when handleClose is called", async () => {
    const { result } = renderHook(() => useTasks());
    await act(async () => {});

    act(() => result.current.handleEdit(mockTasks[0]));
    act(() => result.current.handleClose());

    expect(result.current.isModalOpen).toBe(false);
    expect(result.current.editingTask).toBeUndefined();
  });
});
