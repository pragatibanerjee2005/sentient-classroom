import { useMemo, useState } from "react";
import axios from "axios";
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

// Keep API relative so frontend and backend work as one app entry via Vite proxy.
const API_BASE_URL = "/api";

const students = [
  { id: 1, name: "Aarav Singh", baseEngagement: 91 },
  { id: 2, name: "Meera Sharma", baseEngagement: 78 },
  { id: 3, name: "Rohan Gupta", baseEngagement: 64 },
  { id: 4, name: "Kavya Nair", baseEngagement: 84 },
  { id: 5, name: "Ishaan Patel", baseEngagement: 73 },
];

function Card({ title, children }) {
  return (
    <section className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-5 shadow-lg shadow-black/20 backdrop-blur">
      <h2 className="mb-4 text-lg font-semibold text-cyan-200">{title}</h2>
      {children}
    </section>
  );
}

function App() {
  const [engagement, setEngagement] = useState({
    engagement_score: 72,
    status: "Attentive",
  });
  const [isDetecting, setIsDetecting] = useState(false);

  const [feedbackForm, setFeedbackForm] = useState({
    name: students[0].name,
    score: 75,
  });
  const [feedbackResult, setFeedbackResult] = useState("");
  const [isGeneratingFeedback, setIsGeneratingFeedback] = useState(false);

  const [predictionForm, setPredictionForm] = useState({ score: 75, marks: 68 });
  const [predictionResult, setPredictionResult] = useState(null);
  const [isPredicting, setIsPredicting] = useState(false);

  const [isStoring, setIsStoring] = useState(false);
  const [txMessage, setTxMessage] = useState("");

  const [alerts, setAlerts] = useState(["Low engagement detected for Rohan Gupta"]);

  const chartData = useMemo(
    () => ({
      labels: students.map((student) => student.name.split(" ")[0]),
      datasets: [
        {
          label: "Engagement %",
          data: students.map((student) => student.baseEngagement),
          backgroundColor: [
            "rgba(34, 211, 238, 0.65)",
            "rgba(129, 140, 248, 0.65)",
            "rgba(244, 114, 182, 0.65)",
            "rgba(52, 211, 153, 0.65)",
            "rgba(251, 191, 36, 0.65)",
          ],
          borderRadius: 8,
        },
      ],
    }),
    [],
  );

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { labels: { color: "#cbd5e1" } },
    },
    scales: {
      y: { ticks: { color: "#94a3b8" }, grid: { color: "rgba(148, 163, 184, 0.2)" }, min: 0, max: 100 },
      x: { ticks: { color: "#94a3b8" }, grid: { display: false } },
    },
  };

  const handleStartDetection = async () => {
    setIsDetecting(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/engagement`);
      setEngagement(response.data);
      if (response.data.engagement_score < 70) {
        setAlerts((prev) => [`Low engagement detected (${response.data.engagement_score}%)`, ...prev].slice(0, 3));
      }
    } catch {
      const fallbackScore = Math.floor(Math.random() * 51) + 50;
      setEngagement({
        engagement_score: fallbackScore,
        status: fallbackScore >= 70 ? "Attentive" : "Distracted",
      });
    } finally {
      setIsDetecting(false);
    }
  };

  const handleGenerateFeedback = async () => {
    setIsGeneratingFeedback(true);
    setFeedbackResult("");
    try {
      const response = await axios.post(`${API_BASE_URL}/feedback`, feedbackForm);
      setFeedbackResult(response.data.feedback);
    } catch {
      setFeedbackResult(
        `${feedbackForm.name} is attentive but needs improvement in problem-solving consistency.`,
      );
    } finally {
      setIsGeneratingFeedback(false);
    }
  };

  const handlePredict = async () => {
    setIsPredicting(true);
    setPredictionResult(null);
    try {
      const response = await axios.post(`${API_BASE_URL}/predict`, predictionForm);
      setPredictionResult(response.data);
    } catch {
      const predicted_score = Math.round(predictionForm.score * 0.6 + predictionForm.marks * 0.4);
      setPredictionResult({
        predicted_score,
        risk_level: predictionForm.score < 65 ? "High" : predictionForm.score < 80 ? "Medium" : "Low",
      });
    } finally {
      setIsPredicting(false);
    }
  };

  const handleStoreBlockchain = async () => {
    setIsStoring(true);
    setTxMessage("");
    await new Promise((resolve) => setTimeout(resolve, 1400));
    const hashSuffix = Math.random().toString(16).slice(2, 10).toUpperCase();
    setTxMessage(`Transaction Successful ✅ (Hash: 0xABC123${hashSuffix})`);
    setIsStoring(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 px-4 py-6 md:px-10">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="rounded-2xl border border-slate-700/70 bg-slate-900/60 p-6 backdrop-blur">
          <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">SCMS++</p>
          <h1 className="mt-2 text-2xl font-bold text-white md:text-3xl">Sentient Classroom Dashboard</h1>
          <p className="mt-2 text-sm text-slate-300">AI + Blockchain hackathon prototype for quick live demo.</p>
        </header>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <Card title="Engagement Detection">
            <p className="mb-3 text-sm text-slate-300">Current Status: <span className="font-semibold text-white">{engagement.status}</span></p>
            <p className="mb-4 text-3xl font-bold text-cyan-300">{engagement.engagement_score}%</p>
            <button
              type="button"
              onClick={handleStartDetection}
              disabled={isDetecting}
              className="w-full rounded-lg bg-cyan-500 px-4 py-2 font-medium text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isDetecting ? "Detecting..." : "Start Detection"}
            </button>
          </Card>

          <Card title="Feedback Generator">
            <div className="space-y-3">
              <select
                className="w-full rounded-lg border border-slate-600 bg-slate-800 p-2 text-sm text-slate-100"
                value={feedbackForm.name}
                onChange={(event) =>
                  setFeedbackForm((prev) => ({ ...prev, name: event.target.value }))
                }
              >
                {students.map((student) => (
                  <option key={student.id} value={student.name}>
                    {student.name}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min="0"
                max="100"
                className="w-full rounded-lg border border-slate-600 bg-slate-800 p-2 text-sm text-slate-100"
                value={feedbackForm.score}
                onChange={(event) =>
                  setFeedbackForm((prev) => ({ ...prev, score: Number(event.target.value) }))
                }
                placeholder="Engagement score"
              />
              <button
                type="button"
                onClick={handleGenerateFeedback}
                disabled={isGeneratingFeedback}
                className="w-full rounded-lg bg-indigo-500 px-4 py-2 font-medium text-white transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isGeneratingFeedback ? "Generating..." : "Generate Feedback"}
              </button>
              {feedbackResult && (
                <p className="rounded-lg bg-slate-800 p-3 text-sm text-slate-200">{feedbackResult}</p>
              )}
            </div>
          </Card>

          <Card title="Prediction Module">
            <div className="space-y-3">
              <input
                type="number"
                min="0"
                max="100"
                className="w-full rounded-lg border border-slate-600 bg-slate-800 p-2 text-sm text-slate-100"
                value={predictionForm.score}
                onChange={(event) =>
                  setPredictionForm((prev) => ({ ...prev, score: Number(event.target.value) }))
                }
                placeholder="Engagement score"
              />
              <input
                type="number"
                min="0"
                max="100"
                className="w-full rounded-lg border border-slate-600 bg-slate-800 p-2 text-sm text-slate-100"
                value={predictionForm.marks}
                onChange={(event) =>
                  setPredictionForm((prev) => ({ ...prev, marks: Number(event.target.value) }))
                }
                placeholder="Marks"
              />
              <button
                type="button"
                onClick={handlePredict}
                disabled={isPredicting}
                className="w-full rounded-lg bg-emerald-500 px-4 py-2 font-medium text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPredicting ? "Predicting..." : "Predict Performance"}
              </button>
              {predictionResult && (
                <div className="rounded-lg bg-slate-800 p-3 text-sm text-slate-200">
                  <p>Predicted Score: <span className="font-semibold text-white">{predictionResult.predicted_score}</span></p>
                  <p>Risk Level: <span className="font-semibold text-white">{predictionResult.risk_level}</span></p>
                </div>
              )}
            </div>
          </Card>

          <Card title="Students">
            <ul className="space-y-2 text-sm text-slate-200">
              {students.map((student) => (
                <li
                  key={student.id}
                  className="flex items-center justify-between rounded-lg bg-slate-800/80 px-3 py-2"
                >
                  <span>{student.name}</span>
                  <span className="text-cyan-300">{student.baseEngagement}%</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card title="Alerts">
            <div className="space-y-2 text-sm">
              {alerts.map((alert, index) => (
                <p key={`${alert}-${index}`} className="rounded-lg bg-rose-500/15 p-3 text-rose-200">
                  {alert}
                </p>
              ))}
            </div>
          </Card>

          <Card title="Blockchain Simulation">
            <p className="mb-4 text-sm text-slate-300">
              Mimic immutable storage for generated classroom feedback.
            </p>
            <button
              type="button"
              onClick={handleStoreBlockchain}
              disabled={isStoring}
              className="w-full rounded-lg bg-violet-500 px-4 py-2 font-medium text-white transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isStoring ? "Storing on Blockchain..." : "Store Feedback on Blockchain"}
            </button>
            {txMessage && <p className="mt-3 rounded-lg bg-slate-800 p-3 text-sm text-emerald-300">{txMessage}</p>}
          </Card>
        </div>

        <Card title="Engagement Graph">
          <Bar data={chartData} options={chartOptions} />
        </Card>
      </div>
    </main>
  );
}

export default App;
