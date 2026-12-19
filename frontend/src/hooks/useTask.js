import { useCallback, useEffect, useState } from "react";
import { fetchTasks } from "../services";

// Fetches the tasks and exposes { tasks, loading, error, refreshTasks }.
const useTask = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refreshTasks = useCallback(async () => {
    try {
      setError("");
      setTasks(await fetchTasks());
    } catch (err) {
      setError("Could not load tasks. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshTasks();
  }, [refreshTasks]);

  return { tasks, loading, error, refreshTasks };
};

export default useTask;
