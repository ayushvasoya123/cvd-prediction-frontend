
import { Card } from "@/components/ui/Card";
import { Database, FileSpreadsheet, Brain, BarChart, Rocket } from 'lucide-react';

const steps = [
    {
        title: "1. Data Collection",
        desc: "Gathering patient health records. The dataset consists of 70,000 records from medical examinations.",
        icon: Database,
        color: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
    },
    {
        title: "2. Data Preprocessing",
        desc: "Cleaning data, handling duplicates, converting age (days to years), scaling features, and splitting into Train/Test sets.",
        icon: FileSpreadsheet,
        color: "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400"
    },
    {
        title: "3. Model Training",
        desc: "Training various ML algorithms (Logistic Regression, Random Forest, etc.) on the training set to learn patterns.",
        icon: Brain,
        color: "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400"
    },
    {
        title: "4. Model Evaluation",
        desc: "Testing models on the unseen test set (20%) using metrics like Accuracy, Precision, Recall, and F1-Score.",
        icon: BarChart,
        color: "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400"
    },
    {
        title: "5. Prediction & Deployment",
        desc: "Integrating the best performing model into this web application for real-time user predictions.",
        icon: Rocket,
        color: "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400"
    }
];

export default function LifecyclePage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="mb-10 text-center">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">ML Project Lifecycle</h1>
                <p className="max-w-2xl mx-auto text-gray-500 dark:text-gray-400">
                    A step-by-step breakdown of how this machine learning project was executed from raw data to a deployable application.
                </p>
            </div>

            <div className="max-w-4xl mx-auto">
                <div className="relative border-l-4 border-gray-200 dark:border-gray-800 ml-6 md:ml-10 space-y-12 py-4">
                    {steps.map((step, idx) => (
                        <div key={idx} className="relative">
                            {/* Dot on line */}
                            <div className="absolute -left-[35px] md:-left-[51px] top-6 h-6 w-6 rounded-full border-4 border-white dark:border-slate-900 bg-gray-300 dark:bg-gray-600"></div>

                            <div className="pl-6 md:pl-10">
                                <Card className="hover:shadow-lg transition-all duration-300">
                                    <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                                        <div className={`p-4 rounded-full flex-shrink-0 ${step.color}`}>
                                            <step.icon className="h-8 w-8" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">{step.title}</h3>
                                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                                {step.desc}
                                            </p>
                                        </div>
                                    </div>
                                </Card>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
