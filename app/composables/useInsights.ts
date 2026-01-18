import type { Insight } from "~/types/insights.type";
import { v7 as uuid } from "uuid";

export const useInsights = () => {
  const insights = useState<Insight[]>("insights", () => []);

  const recentlyDeleted = useState<Insight | null>(
    "recentlyDeleted",
    () => null,
  );

  // Load from localStorage
  onMounted(() => {
    if (import.meta.client && insights.value.length === 0) {
      const stored = localStorage.getItem(STORAGE_KEY);

      if (stored) {
        insights.value = JSON.parse(stored);
      }
    }
  });

  const saveInsight = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(insights.value));
  };

  const addInsight = (insight: Omit<Insight, "id">) => {
    insights.value.push({
      id: uuid(),
      ...insight,
    });

    saveInsight();
  };

  const deleteInsight = (id: string) => {
    recentlyDeleted.value = insights.value.find(
      (insight) => insight.id === id,
    ) as Insight;

    if (!recentlyDeleted.value) return;

    insights.value = insights.value.filter((insight) => insight.id !== id);

    saveInsight();

    setTimeout(() => {
      recentlyDeleted.value = null;
    }, 5000);
  };

  const undoDelete = () => {
    if (!recentlyDeleted.value) return null;

    insights.value.unshift(recentlyDeleted.value);
    recentlyDeleted.value = null;

    saveInsight();
  };

  return { insights, recentlyDeleted, addInsight, deleteInsight, undoDelete };
};
