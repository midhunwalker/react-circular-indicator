
import { useEffect, useState } from "react";
import { TaskProgress } from "../models/Task";
import { fetchTaskProgress } from "../services/api";

export const useTaskProgress = () => {
  const [data, setData] = useState<TaskProgress | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const result = await fetchTaskProgress();
        setData(result);
      } catch (error) {
        console.error("Failed to load task progress", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return { data, loading };
};
