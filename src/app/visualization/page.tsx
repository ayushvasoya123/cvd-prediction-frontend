"use client";

import * as React from "react";
import { Card } from "@/components/ui/Card";
import { Bar } from "react-chartjs-2";
import { useTheme } from "next-themes";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
  Filler,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement, Filler);

type VisualizationResponse = {
  age_dist: {
    labels: string[];
    no_disease: number[];
    disease: number[];
  };
  chol_dist: {
    labels: string[];
    no_disease: number[];
    disease: number[];
  };
  heatmap: {
    labels: string[];
    values: number[][];
  };
};

const API_BASE_URL =
  (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");

export default function VisualizationPage() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const [apiData, setApiData] = React.useState<VisualizationResponse | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    let isMounted = true;
    let intervalId: NodeJS.Timeout | null = null;

    const loadVisualization = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/visualization`, { cache: "no-store" });
        if (!response.ok) {
          throw new Error(`Visualization request failed (${response.status})`);
        }
        const data = (await response.json()) as VisualizationResponse;
        if (isMounted) {
          setApiData(data);
          setError(null);
        }
      } catch {
        if (isMounted) {
          setError("Unable to fetch visualization data from backend.");
        }
      }
    };

    void loadVisualization();
    intervalId = setInterval(() => {
      void loadVisualization();
    }, 15000);

    return () => {
      isMounted = false;
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, []);

  if (!apiData) {
    return <div className="flex h-screen items-center justify-center text-gray-500">Loading dynamic charts...</div>;
  }

  const textColor = isDark ? "#E5E7EB" : "#1F2937";
  const gridColor = isDark ? "#374151" : "#E5E7EB";

  const baseOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" as const, labels: { color: textColor } },
      title: { display: false, text: "" },
    },
    scales: {
      x: {
        ticks: { color: textColor },
        grid: { color: gridColor },
      },
      y: {
        ticks: { color: textColor },
        grid: { color: gridColor },
      },
    },
  };

  const ageData = {
    labels: apiData.age_dist.labels,
    datasets: [
      {
        label: "No Disease",
        data: apiData.age_dist.no_disease,
        backgroundColor: "rgba(34, 197, 94, 0.6)",
      },
      {
        label: "Disease",
        data: apiData.age_dist.disease,
        backgroundColor: "rgba(239, 68, 68, 0.6)",
      },
    ],
  };

  const cholData = {
    labels: apiData.chol_dist.labels,
    datasets: [
      {
        label: "No Disease",
        data: apiData.chol_dist.no_disease,
        backgroundColor: "rgba(34, 197, 94, 0.6)",
      },
      {
        label: "Disease",
        data: apiData.chol_dist.disease,
        backgroundColor: "rgba(239, 68, 68, 0.6)",
      },
    ],
  };

  const labels = apiData.heatmap.labels;
  const correlations = labels.map((name, i) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    values: apiData.heatmap.values[i],
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">Data Visualization</h1>
        <p className="max-w-2xl mx-auto text-gray-500 dark:text-gray-400">
          Graphical representation of key features and their relationship with cardiovascular disease.
        </p>
        {error && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card title="Age vs Cardiovascular Disease" className="min-h-[400px] flex flex-col items-center justify-center p-4">
          <Bar
            options={{
              ...baseOptions,
              plugins: {
                ...baseOptions.plugins,
                title: { display: true, text: "Disease Frequency by Age Group" },
              },
            }}
            data={ageData}
          />
        </Card>

        <Card title="Cholesterol Levels vs Disease" className="min-h-[400px] flex flex-col items-center justify-center p-4">
          <Bar
            options={{
              ...baseOptions,
              scales: {
                ...baseOptions.scales,
                x: { ...baseOptions.scales.x, stacked: true },
                y: { ...baseOptions.scales.y, stacked: true },
              },
            }}
            data={cholData}
          />
        </Card>

        <Card title="Feature Correlation Heatmap" className="min-h-[400px] flex flex-col items-center justify-center p-4 md:col-span-2">
          <div className="w-full overflow-x-auto">
            <div className="grid gap-1 text-[10px]" style={{ gridTemplateColumns: `repeat(${labels.length + 1}, minmax(48px, 1fr))` }}>
              <div />
              {labels.map((l) => (
                <div key={l} className="font-bold text-center flex items-end justify-center pb-1 truncate uppercase text-gray-700 dark:text-gray-300">
                  {l}
                </div>
              ))}

              {correlations.map((row) => (
                <React.Fragment key={row.name}>
                  <div className="font-bold flex items-center justify-end pr-2 whitespace-nowrap text-gray-700 dark:text-gray-300">{row.name}</div>
                  {row.values.map((val, j) => {
                    const opacity = Math.abs(val);
                    return (
                      <div
                        key={`${row.name}-${j}`}
                        className="aspect-square flex items-center justify-center text-white font-medium rounded-sm transition-transform hover:scale-110"
                        style={{ backgroundColor: `rgba(220, 38, 38, ${opacity})` }}
                        title={`Correlation: ${val}`}
                      >
                        {val.toFixed(2)}
                      </div>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
