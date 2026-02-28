import { Card } from "@/components/ui/Card";
import { BookOpen, Code, Database, User } from 'lucide-react';

export default function AboutPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="mb-10 text-center">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">About The Project</h1>
                <p className="max-w-2xl mx-auto text-gray-500 dark:text-gray-400">
                    A comprehensive overview of the technical stack, dataset, and academic objectives.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Project Description */}
                <Card title="Academic Context" className="md:col-span-2 border-t-4 border-t-red-600 dark:border-t-red-700">
                    <div className="flex gap-4">
                        <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-lg h-fit">
                            <BookOpen className="h-6 w-6 text-red-600 dark:text-red-400" />
                        </div>
                        <div>
                            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                                This application serves as the frontend interface for a <strong>Final Year B.Tech Machine Learning Project</strong>.
                                The primary objective is to demonstrate the practical application of supervised learning algorithms
                                in the healthcare domain. It showcases the complete pipeline from data ingestion to model deployment,
                                emphasizing the importance of early detection in cardiovascular health.
                            </p>
                        </div>
                    </div>
                </Card>

                {/* Tech Stack */}
                <Card title="Technology Stack" className="border-t-4 border-t-blue-600 dark:border-t-blue-700">
                    <div className="flex gap-4">
                        <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg h-fit">
                            <Code className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div className="w-full">
                            <p className="text-gray-700 dark:text-gray-300 mb-4">
                                Built with modern web technologies and standard ML libraries:
                            </p>
                            <div className="space-y-3">
                                <div>
                                    <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Frontend</span>
                                    <div className="flex flex-wrap gap-2 mt-1">
                                        <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-sm text-gray-700 dark:text-gray-300">Next.js 14</span>
                                        <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-sm text-gray-700 dark:text-gray-300">Tailwind CSS</span>
                                        <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-sm text-gray-700 dark:text-gray-300">Chart.js</span>
                                    </div>
                                </div>
                                <div>
                                    <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Machine Learning (Python)</span>
                                    <div className="flex flex-wrap gap-2 mt-1">
                                        <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-sm text-gray-700 dark:text-gray-300">Scikit-Learn</span>
                                        <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-sm text-gray-700 dark:text-gray-300">Pandas</span>
                                        <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-sm text-gray-700 dark:text-gray-300">NumPy</span>
                                        <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-sm text-gray-700 dark:text-gray-300">Matplotlib</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Dataset Info */}
                <Card title="Dataset Details" className="border-t-4 border-t-green-600 dark:border-t-green-700">
                    <div className="flex gap-4">
                        <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg h-fit">
                            <Database className="h-6 w-6 text-green-600 dark:text-green-400" />
                        </div>
                        <div>
                            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                                The model was trained on a large-scale cardiovascular disease dataset.
                            </p>
                            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                                <li className="flex items-center justify-between border-b pb-1">
                                    <span>Total Records</span>
                                    <span className="font-bold">70,000</span>
                                </li>
                                <li className="flex items-center justify-between border-b pb-1">
                                    <span>Features</span>
                                    <span className="font-bold">11 Independent + 1 Target</span>
                                </li>
                                <li className="flex items-center justify-between font-mono text-xs pt-1">
                                    <span>Source</span>
                                    <span>Kaggle / Medical Institutes</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
