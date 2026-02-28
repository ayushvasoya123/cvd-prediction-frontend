"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Database, Download, Filter, ChevronLeft, ChevronRight, Users, Activity, TrendingUp, RefreshCw } from "lucide-react";

type DatasetRow = {
  age: number | null;
  gender: number | null;
  height: number | null;
  weight: number | null;
  ap_hi: number | null;
  ap_lo: number | null;
  cholesterol: number | null;
  gluc: number | null;
  smoke: number | null;
  alco: number | null;
  active: number | null;
  cardio: number | null;
  bmi: number | null;
};

type DatasetResponse = {
  rows: DatasetRow[];
  pagination: {
    page: number;
    page_size: number;
    total_pages: number;
    filtered_records: number;
    start_index: number;
    end_index: number;
  };
  filters: {
    cardio: string;
    high_bp: boolean;
  };
  stats: {
    total_records: number;
    disease_records: number;
    disease_prevalence_pct: number;
    avg_age_years: number;
  };
  last_updated_utc: string;
};

const ROWS_PER_PAGE = 10;
const API_BASE_URL =
  (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");

export default function DatasetPage() {
  const [rows, setRows] = useState<DatasetRow[]>([]);
  const [page, setPage] = useState(1);
  const [filterCardio, setFilterCardio] = useState("");
  const [filterBP, setFilterBP] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [meta, setMeta] = useState<DatasetResponse["pagination"] | null>(null);
  const [stats, setStats] = useState<DatasetResponse["stats"] | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string>("");

  const queryString = useMemo(() => {
    const params = new URLSearchParams({
      page: String(page),
      page_size: String(ROWS_PER_PAGE),
      high_bp: String(filterBP),
    });
    if (filterCardio !== "") {
      params.set("cardio", filterCardio);
    }
    return params.toString();
  }, [page, filterBP, filterCardio]);

  const fetchDataset = useCallback(
    async (silent = false) => {
      if (!silent) {
        setIsLoading(true);
      } else {
        setIsRefreshing(true);
      }

      try {
        const response = await fetch(`${API_BASE_URL}/dataset?${queryString}`, { cache: "no-store" });
        if (!response.ok) {
          throw new Error(`Dataset request failed (${response.status})`);
        }

        const data = (await response.json()) as DatasetResponse;
        setRows(data.rows);
        setMeta(data.pagination);
        setStats(data.stats);
        setLastUpdated(data.last_updated_utc);
        setError(null);
      } catch {
        setError("Unable to fetch dataset from backend. Start Flask server and try again.");
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [queryString]
  );

  useEffect(() => {
    void fetchDataset(false);
  }, [fetchDataset]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      void fetchDataset(true);
    }, 20000);

    return () => clearInterval(intervalId);
  }, [fetchDataset]);

  const downloadCSV = () => {
    const params = new URLSearchParams({ high_bp: String(filterBP) });
    if (filterCardio !== "") {
      params.set("cardio", filterCardio);
    }
    const downloadUrl = `${API_BASE_URL}/dataset/export?${params.toString()}`;
    window.open(downloadUrl, "_blank", "noopener,noreferrer");
  };

  const columns = [
    { key: "age", label: "Age (Years)" },
    { key: "gender", label: "Gender" },
    { key: "height", label: "Height (cm)" },
    { key: "weight", label: "Weight (kg)" },
    { key: "ap_hi", label: "Systolic BP" },
    { key: "ap_lo", label: "Diastolic BP" },
    { key: "bmi", label: "BMI" },
    { key: "cholesterol", label: "Cholesterol" },
    { key: "gluc", label: "Glucose" },
    { key: "smoke", label: "Smoking" },
    { key: "alco", label: "Alcohol" },
    { key: "active", label: "Active" },
    { key: "cardio", label: "Cardiovascular Disease" },
  ] as const;

  const getColumnValue = (row: DatasetRow, key: (typeof columns)[number]["key"]) => {
    const value = row[key];
    switch (key) {
      case "gender":
        return value === 1 ? "Female" : value === 2 ? "Male" : "N/A";
      case "cholesterol":
        return value === 1 ? "Normal" : value === 2 ? "Above Normal" : value === 3 ? "Well Above" : "N/A";
      case "gluc":
        return value === 1 ? "Normal" : value === 2 ? "Above Normal" : value === 3 ? "Well Above" : "N/A";
      case "smoke":
      case "alco":
      case "active":
        return value === 1 ? "Yes" : value === 0 ? "No" : "N/A";
      case "cardio":
        if (value === 1) {
          return <span className="px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 rounded-md text-xs font-medium">Yes</span>;
        }
        if (value === 0) {
          return <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-md text-xs font-medium">No</span>;
        }
        return "N/A";
      case "bmi":
        return value == null ? "N/A" : Number(value).toFixed(2);
      default:
        return value == null ? "N/A" : value;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 page-enter">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">Cardiovascular Dataset</h1>
        <p className="max-w-2xl mx-auto text-gray-500 dark:text-gray-400">
          Fully dynamic table from your exact dataset with server-side filtering, pagination, auto-refresh, and export.
        </p>
        <div className="mt-3 text-sm text-gray-500 dark:text-gray-400 flex items-center justify-center gap-2">
          <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
          {lastUpdated ? `Last refresh: ${new Date(lastUpdated).toLocaleString()}` : "Waiting for dataset response..."}
        </div>
        {error && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="border-t-4 border-t-blue-500 dark:border-t-blue-400 card-enter">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20">
              <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {stats ? stats.total_records.toLocaleString() : "..."}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Total Records</div>
            </div>
          </div>
        </Card>

        <Card className="border-t-4 border-t-red-500 dark:border-t-red-400 card-enter" style={{ animationDelay: "80ms" }}>
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20">
              <Activity className="h-6 w-6 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {stats ? `${stats.disease_prevalence_pct}%` : "..."}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Disease Prevalence</div>
            </div>
          </div>
        </Card>

        <Card className="border-t-4 border-t-purple-500 dark:border-t-purple-400 card-enter" style={{ animationDelay: "160ms" }}>
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-purple-50 dark:bg-purple-900/20">
              <TrendingUp className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats ? stats.avg_age_years : "..."}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Average Age</div>
            </div>
          </div>
        </Card>
      </div>

      <Card className="mb-6 border-t-4 border-t-red-600 dark:border-t-red-700 card-enter" style={{ animationDelay: "220ms" }}>
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-gray-500 dark:text-gray-400" />
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">Filters</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 flex-1">
            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Disease Status</label>
              <select
                className="w-full sm:w-48 rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-black text-gray-900 dark:text-gray-100 shadow-sm focus:border-red-500 focus:ring-red-500 text-sm p-2 border"
                value={filterCardio}
                onChange={(e) => {
                  setFilterCardio(e.target.value);
                  setPage(1);
                }}
              >
                <option value="">All Records</option>
                <option value="0">No Disease</option>
                <option value="1">With Disease</option>
              </select>
            </div>

            <div className="flex items-center">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filterBP}
                  onChange={(e) => {
                    setFilterBP(e.target.checked);
                    setPage(1);
                  }}
                  className="rounded border-gray-300 dark:border-gray-700 text-red-600 focus:ring-red-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">High BP (Systolic &gt; 140)</span>
              </label>
            </div>

            <button
              onClick={downloadCSV}
              className="ml-auto inline-flex items-center gap-2 px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all duration-300 hover:-translate-y-0.5"
            >
              <Download className="h-4 w-4" />
              Download CSV ({meta ? meta.filtered_records.toLocaleString() : "..."})
            </button>
          </div>
        </div>
      </Card>

      <Card className="overflow-hidden border-t-4 border-t-gray-400 dark:border-t-gray-500 card-enter" style={{ animationDelay: "280ms" }}>
        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <div className="text-center">
                <Database className="h-12 w-12 text-gray-400 dark:text-gray-600 mx-auto mb-4 animate-pulse" />
                <p className="text-gray-500 dark:text-gray-400">Loading dataset...</p>
              </div>
            </div>
          ) : (
            <>
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
                <thead className="bg-gray-50 dark:bg-gray-900/50">
                  <tr>
                    {columns.map((col) => (
                      <th key={col.key} className="px-4 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-black divide-y divide-gray-200 dark:divide-gray-800">
                  {rows.length === 0 ? (
                    <tr>
                      <td colSpan={columns.length} className="px-4 py-12 text-center">
                        <p className="text-gray-500 dark:text-gray-400">No records found matching the filters.</p>
                      </td>
                    </tr>
                  ) : (
                    rows.map((row, i) => (
                      <tr key={`${row.age}-${row.weight}-${i}`} className="hover:bg-gray-50 dark:hover:bg-gray-900/30 transition-colors duration-200">
                        {columns.map((col) => (
                          <td key={col.key} className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                            {getColumnValue(row, col.key)}
                          </td>
                        ))}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>

              {meta && meta.filtered_records > 0 && (
                <div className="px-4 py-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-sm text-gray-700 dark:text-gray-300">
                      Showing <span className="font-medium">{meta.start_index}</span> to <span className="font-medium">{meta.end_index}</span> of{" "}
                      <span className="font-medium">{meta.filtered_records.toLocaleString()}</span> results
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                        disabled={meta.page === 1}
                        className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-black border border-gray-300 dark:border-gray-700 rounded-md hover:bg-gray-50 dark:hover:bg-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:-translate-y-0.5"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        Previous
                      </button>
                      <div className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300">Page {meta.page} of {meta.total_pages}</div>
                      <button
                        onClick={() => setPage((prev) => Math.min(meta.total_pages, prev + 1))}
                        disabled={meta.page === meta.total_pages}
                        className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-black border border-gray-300 dark:border-gray-700 rounded-md hover:bg-gray-50 dark:hover:bg-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:-translate-y-0.5"
                      >
                        Next
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </Card>
    </div>
  );
}
