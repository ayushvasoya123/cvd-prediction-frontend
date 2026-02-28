
import { Card } from "@/components/ui/Card";
import { ArrowRight, Scissors, Ruler, Binary, Divide } from 'lucide-react';

export default function PreprocessingPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="mb-10 text-center">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">Data Preprocessing</h1>
                <p className="max-w-2xl mx-auto text-gray-500 dark:text-gray-400">
                    Crucial steps taken to prepare the raw dataset for Machine Learning model training.
                </p>
            </div>

            <div className="space-y-8">

                {/* Step 1: Feature Engineering */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    <div className="md:col-span-1 flex justify-center">
                        <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                            <span className="text-xl font-bold text-blue-600">1</span>
                        </div>
                    </div>
                    <div className="md:col-span-11">
                        <Card title="Age Conversion" className="border-l-4 border-blue-500">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-blue-50 rounded-lg">
                                    <Divide className="h-6 w-6 text-blue-600" />
                                </div>
                                <div>
                                    <p className="text-gray-700 leading-relaxed">
                                        The original dataset records age in <strong>days</strong>. To make this interpretable and useful for the model, we convert it to years.
                                    </p>
                                    <div className="mt-4 bg-gray-50 p-4 rounded-md border border-gray-200 font-mono text-sm text-gray-800">
                                        Age<span className="text-gray-400">_years</span> = floor(Age<span className="text-gray-400">_days</span> / 365.25)
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>

                {/* Step 2: Feature Scaling */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    <div className="md:col-span-1 flex justify-center">
                        <div className="h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center">
                            <span className="text-xl font-bold text-indigo-600">2</span>
                        </div>
                    </div>
                    <div className="md:col-span-11">
                        <Card title="Feature Scaling (Standardization)" className="border-l-4 border-indigo-500">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-indigo-50 rounded-lg">
                                    <Ruler className="h-6 w-6 text-indigo-600" />
                                </div>
                                <div>
                                    <p className="text-gray-700 leading-relaxed">
                                        Continuous variables like <strong>Height</strong>, <strong>Weight</strong>, and <strong>Blood Pressure</strong> have different units and ranges. Scaling ensures that no single feature dominates the distance calculations in algorithms like KNN or SVM.
                                    </p>
                                    <p className="mt-2 text-sm text-gray-500">
                                        <strong>Method Used:</strong> StandardScaler (Z-score normalization).
                                    </p>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>

                {/* Step 3: Encoding */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    <div className="md:col-span-1 flex justify-center">
                        <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center">
                            <span className="text-xl font-bold text-purple-600">3</span>
                        </div>
                    </div>
                    <div className="md:col-span-11">
                        <Card title="Categorical Encoding" className="border-l-4 border-purple-500">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-purple-50 rounded-lg">
                                    <Binary className="h-6 w-6 text-purple-600" />
                                </div>
                                <div>
                                    <p className="text-gray-700 leading-relaxed">
                                        The dataset allows for direct use of label encoded values for ordinal data, but we ensure binary consistency.
                                    </p>
                                    <ul className="list-disc list-inside mt-2 text-gray-700 space-y-1">
                                        <li><strong>Gender:</strong> Preserved as 1 (Female) and 2 (Male).</li>
                                        <li><strong>Target (Cardio):</strong> Already Binary (0/1).</li>
                                        <li><strong>Cholesterol/Gluc:</strong> Ordinal encoding (1, 2, 3) is preserved as it reflects severity order.</li>
                                    </ul>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>

                {/* Step 4: Split */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    <div className="md:col-span-1 flex justify-center">
                        <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
                            <span className="text-xl font-bold text-green-600">4</span>
                        </div>
                    </div>
                    <div className="md:col-span-11">
                        <Card title="Train-Test Split" className="border-l-4 border-green-500">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-green-50 rounded-lg">
                                    <Scissors className="h-6 w-6 text-green-600" />
                                </div>
                                <div>
                                    <p className="text-gray-700 leading-relaxed">
                                        The dataset is split to evaluate model performance on unseen data.
                                    </p>
                                    <div className="mt-4 flex flex-col md:flex-row gap-4">
                                        <div className="flex-1 bg-green-100 p-4 rounded text-center border border-green-200">
                                            <div className="text-2xl font-bold text-green-700">80%</div>
                                            <div className="text-sm text-green-800">Training Set (56,000 samples)</div>
                                        </div>
                                        <div className="flex-1 bg-gray-100 p-4 rounded text-center border border-gray-200">
                                            <div className="text-2xl font-bold text-gray-700">20%</div>
                                            <div className="text-sm text-gray-800">Testing Set (14,000 samples)</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>

            </div>
        </div>
    );
}
