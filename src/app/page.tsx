"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { ArrowRight, Database, Activity } from "lucide-react";

type DashboardResponse = {
  dataset: {
    total_records: number;
    disease_records: number;
    disease_prevalence_pct: number;
    high_bp_records: number;
    feature_count: number;
    avg_age_years: number | null;
  };
  model: {
    name: string;
    algorithms_tested: number;
    metrics?: {
      accuracy?: number;
    };
  };
  last_updated_utc: string;
};

const API_BASE_URL =
  (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");

export default function Home() {
  const [dashboard, setDashboard] = useState<DashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    let intervalId: NodeJS.Timeout | null = null;

    const loadDashboard = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/dashboard`, { cache: "no-store" });
        if (!response.ok) {
          throw new Error(`Dashboard request failed (${response.status})`);
        }
        const data = (await response.json()) as DashboardResponse;
        if (isMounted) {
          setDashboard(data);
          setError(null);
        }
      } catch {
        if (isMounted) {
          setError("Unable to load live dashboard data. Check backend server.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    void loadDashboard();
    intervalId = setInterval(() => {
      void loadDashboard();
    }, 10000);

    return () => {
      isMounted = false;
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, []);

  return (
    <div className="min-h-[calc(100vh-64px)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-gray-100 tracking-tight">
            Cardiovascular Disease <br />
            <span className="text-red-600 dark:text-red-500">Prediction System</span>
          </h1>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Live dashboard powered by your dataset and model metrics from backend APIs.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="/prediction" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-700 transition-colors">
              Predict Heart Disease
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link href="/dataset" className="inline-flex items-center px-6 py-3 border border-gray-300 dark:border-gray-700 text-base font-medium rounded-md text-gray-700 dark:text-gray-200 bg-white dark:bg-black hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
              View Model & Dataset
              <Database className="ml-2 h-5 w-5 text-gray-500 dark:text-gray-400" />
            </Link>
          </div>
          <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
            {dashboard ? `Last refresh: ${new Date(dashboard.last_updated_utc).toLocaleString()}` : "Waiting for live data..."}
          </p>
          {error && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="text-center p-6 border-red-100 dark:border-red-900">
            <Database className="h-10 w-10 text-red-500 mx-auto mb-3" />
            <div className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              {loading || !dashboard ? "..." : dashboard.dataset.total_records.toLocaleString()}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Patient Records</div>
          </Card>
          <Card className="text-center p-6 border-red-100 dark:border-red-900">
            <Activity className="h-10 w-10 text-red-500 mx-auto mb-3" />
            <div className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              {loading || !dashboard ? "..." : dashboard.dataset.feature_count}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Clinical Features</div>
          </Card>
          <Card className="text-center p-6 border-red-100 dark:border-red-900">
            <div className="h-10 w-10 mx-auto mb-3 flex items-center justify-center text-lg font-semibold">AI</div>
            <div className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              {loading || !dashboard ? "..." : dashboard.model.algorithms_tested}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">ML Algorithms</div>
          </Card>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="text-center p-6 border-t-4 border-t-red-500 dark:border-t-red-600">
            <div className="text-sm text-gray-500 dark:text-gray-400">Disease Prevalence</div>
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {loading || !dashboard ? "..." : `${dashboard.dataset.disease_prevalence_pct}%`}
            </div>
          </Card>
          <Card className="text-center p-6 border-t-4 border-t-blue-500 dark:border-t-blue-600">
            <div className="text-sm text-gray-500 dark:text-gray-400">Avg Age</div>
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {loading || !dashboard ? "..." : dashboard.dataset.avg_age_years ?? "N/A"}
            </div>
          </Card>
          <Card className="text-center p-6 border-t-4 border-t-green-500 dark:border-t-green-600">
            <div className="text-sm text-gray-500 dark:text-gray-400">Model Accuracy</div>
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {loading || !dashboard ? "..." : dashboard.model.metrics?.accuracy ? `${dashboard.model.metrics.accuracy}%` : "N/A"}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
