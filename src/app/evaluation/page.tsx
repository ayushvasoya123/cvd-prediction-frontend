"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

type MetricsResponse = {
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
  confusion_matrix: {
    tn: number;
    fp: number;
    fn: number;
    tp: number;
  };
};

const API_BASE_URL =
  (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");

export default function EvaluationPage() {
  const [metrics, setMetrics] = useState<MetricsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    let intervalId: NodeJS.Timeout | null = null;

    const loadMetrics = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/metrics`, { cache: "no-store" });
        if (!response.ok) {
          throw new Error(`Metrics request failed (${response.status})`);
        }
        const data = (await response.json()) as MetricsResponse;
        if (isMounted) {
          setMetrics(data);
          setError(null);
        }
      } catch {
        if (isMounted) {
          setError("Unable to fetch model metrics from backend.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    void loadMetrics();
    intervalId = setInterval(() => {
      void loadMetrics();
    }, 15000);

    return () => {
      isMounted = false;
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, []);

  if (loading || !metrics) {
    return <div className="text-center py-20">Loading Metrics...</div>;
  }

  const chartData = {
    labels: ["Current Model"],
    datasets: [
      {
        label: "Accuracy (%)",
        data: [metrics.accuracy],
        backgroundColor: "rgba(239, 68, 68, 0.7)",
        borderColor: "rgba(239, 68, 68, 1)",
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" as const },
      title: { display: true, text: "Model Accuracy Comparison" },
    },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">Model Evaluation</h1>
        <p className="max-w-2xl mx-auto text-gray-500 dark:text-gray-400">
          Detailed performance metrics of our best performing model (Random Forest) and comparison across all algorithms.
        </p>
        {error && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
        <Card className="text-center p-6 border-t-4 border-t-green-500 dark:border-t-green-600">
          <div className="text-gray-500 dark:text-gray-400 text-sm font-medium uppercase tracking-wider mb-1">Accuracy</div>
          <div className="text-3xl font-extrabold text-gray-900 dark:text-gray-100">{metrics.accuracy}%</div>
        </Card>
        <Card className="text-center p-6 border-t-4 border-t-blue-500 dark:border-t-blue-600">
          <div className="text-gray-500 dark:text-gray-400 text-sm font-medium uppercase tracking-wider mb-1">Precision</div>
          <div className="text-3xl font-extrabold text-gray-900 dark:text-gray-100">{metrics.precision}%</div>
        </Card>
        <Card className="text-center p-6 border-t-4 border-t-yellow-500 dark:border-t-yellow-600">
          <div className="text-gray-500 dark:text-gray-400 text-sm font-medium uppercase tracking-wider mb-1">Recall</div>
          <div className="text-3xl font-extrabold text-gray-900 dark:text-gray-100">{metrics.recall}%</div>
        </Card>
        <Card className="text-center p-6 border-t-4 border-t-purple-500 dark:border-t-purple-600">
          <div className="text-gray-500 dark:text-gray-400 text-sm font-medium uppercase tracking-wider mb-1">F1 Score</div>
          <div className="text-3xl font-extrabold text-gray-900 dark:text-gray-100">{metrics.f1}%</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card title="Confusion Matrix" className="h-[400px]">
          <div className="h-full flex flex-col justify-center items-center p-4">
            <div className="grid grid-cols-3 gap-2 text-center w-full max-w-sm">
              <div className="invisible" />
              <div className="font-bold text-gray-700 pb-2">Predicted: No</div>
              <div className="font-bold text-gray-700 pb-2">Predicted: Yes</div>

              <div className="flex items-center justify-end font-bold text-gray-700 pr-2">Actual: No</div>
              <div className="bg-green-100 p-6 rounded-lg border border-green-200">
                <span className="block text-2xl font-bold text-green-800">TN</span>
                <span className="text-sm font-medium text-green-700">{metrics.confusion_matrix.tn.toLocaleString()}</span>
              </div>
              <div className="bg-red-50 p-6 rounded-lg border border-red-100">
                <span className="block text-2xl font-bold text-red-800">FP</span>
                <span className="text-sm font-medium text-red-700">{metrics.confusion_matrix.fp.toLocaleString()}</span>
              </div>

              <div className="flex items-center justify-end font-bold text-gray-700 pr-2">Actual: Yes</div>
              <div className="bg-red-50 p-6 rounded-lg border border-red-100">
                <span className="block text-2xl font-bold text-red-800">FN</span>
                <span className="text-sm font-medium text-red-700">{metrics.confusion_matrix.fn.toLocaleString()}</span>
              </div>
              <div className="bg-green-100 p-6 rounded-lg border border-green-200">
                <span className="block text-2xl font-bold text-green-800">TP</span>
                <span className="text-sm font-medium text-green-700">{metrics.confusion_matrix.tp.toLocaleString()}</span>
              </div>
            </div>
            <p className="mt-6 text-sm text-gray-500 text-center">
              <strong>TN:</strong> True Negative | <strong>FP:</strong> False Positive | <strong>FN:</strong> False Negative | <strong>TP:</strong> True Positive
            </p>
          </div>
        </Card>

        <Card title="Algorithm Comparison" className="h-[400px] flex flex-col">
          <div className="flex-1 w-full flex items-center justify-center p-4">
            <Bar options={options} data={chartData} />
          </div>
        </Card>
      </div>
    </div>
  );
}
