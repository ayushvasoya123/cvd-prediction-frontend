
import { Card } from "@/components/ui/Card";
import { Brain, Network, Activity, GitGraph, Share2 } from 'lucide-react';

const algorithms = [
    {
        name: "Logistic Regression",
        icon: Activity,
        color: "text-blue-600 dark:text-blue-400",
        bg: "bg-blue-50 dark:bg-blue-900/20",
        desc: "A statistical method for analyzing a dataset in which there are one or more independent variables that determine an outcome.",
        why: "Serves as a robust baseline for binary classification tasks like disease prediction.",
        pros: ["Simple & Interpretable", "Efficient training", "Probabilistic output"]
    },
    {
        name: "Decision Tree",
        icon: GitGraph,
        color: "text-green-600 dark:text-green-400",
        bg: "bg-green-50 dark:bg-green-900/20",
        desc: "A flow-chart-like structure where an internal node represents feature(attribute), the branch represents a decision rule, and each leaf node represents the outcome.",
        why: "Captures non-linear relationships and interactions between health metrics (e.g., age and weight).",
        pros: ["Easy to visualize", "No feature scaling needed", "Handles both num/cat data"]
    },
    {
        name: "Random Forest",
        icon: Network,
        color: "text-purple-600 dark:text-purple-400",
        bg: "bg-purple-50 dark:bg-purple-900/20",
        desc: "An ensemble learning method that operates by constructing a multitude of decision trees at training time.",
        why: "Reduces overfitting compared to single Decision Trees and improves accuracy on medical datasets.",
        pros: ["High Accuracy", "Robust to outliers", "Handles high dimensionality"]
    },
    {
        name: "K-Nearest Neighbors (KNN)",
        icon: Share2,
        color: "text-orange-600 dark:text-orange-400",
        bg: "bg-orange-50 dark:bg-orange-900/20",
        desc: "A non-parametric method used for classification and regression. In both cases, the input consists of the k closest training examples in data space.",
        why: "Effective when similar patients (features close in vector space) likely have the same diagnosis.",
        pros: ["Simple to implementation", "No training phase (Lazy)", "Effective for smaller datasets"]
    },
    {
        name: "Support Vector Machine (SVM)",
        icon: Brain,
        color: "text-red-600 dark:text-red-400",
        bg: "bg-red-50 dark:bg-red-900/20",
        desc: "Supervised learning models with associated learning algorithms that analyze data for classification and regression analysis.",
        why: "Finds the optimal hyperplane that best separates patients with and without disease.",
        pros: ["Effective in high dim", "Memory efficient", "Versatile Kernels"]
    }
];

export default function AlgorithmsPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="mb-10 text-center">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">ML Algorithms Used</h1>
                <p className="max-w-2xl mx-auto text-gray-500 dark:text-gray-400">
                    We explored multiple Machine Learning algorithms to find the most accurate model for cardiovascular disease prediction.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {algorithms.map((algo, idx) => (
                    <Card key={idx} className="hover:shadow-lg transition-all duration-300">
                        <div className="flex items-center gap-4 mb-4">
                            <div className={`p-3 rounded-lg ${algo.bg}`}>
                                <algo.icon className={`h-6 w-6 ${algo.color}`} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">{algo.name}</h3>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">What it does</h4>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{algo.desc}</p>
                            </div>

                            <div>
                                <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">Why Used</h4>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{algo.why}</p>
                            </div>

                            <div>
                                <h4 className="text-sm font-semibold text-green-700 dark:text-green-400 uppercase tracking-wide">Pros</h4>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {algo.pros.map((pro, i) => (
                                        <span key={i} className="px-2 py-1 bg-gray-100 dark:bg-black text-gray-600 dark:text-gray-300 text-xs rounded-md font-medium">
                                            {pro}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
