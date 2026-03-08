import { useState, useEffect, useRef } from "react";

export default function App() {

  const [tab, setTab] = useState("dashboard");
  const [clients, setClients] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [logs, setLogs] = useState([]);
  const [reminders, setReminders] = useState([]);

  const [timerRunning, setTimerRunning] = useState(false);
  const [timerClient, setTimerClient] = useState("");
  const [timerDesc, setTimerDesc] = useState("");
  const [startTime, setStartTime] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    const savedClients = localStorage.getItem("clients");
    const savedInvoices = localStorage.getItem("invoices");
    const savedLogs = localStorage.getItem("logs");
    const savedReminders = localStorage.getItem("reminders");

    if (savedClients) setClients(JSON.parse(savedClients));
    if (savedInvoices) setInvoices(JSON.parse(savedInvoices));
    if (savedLogs) setLogs(JSON.parse(savedLogs));
    if (savedReminders) setReminders(JSON.parse(savedReminders));
  }, []);

  useEffect(() => {
    localStorage.setItem("clients", JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    localStorage.setItem("invoices", JSON.stringify(invoices));
  }, [invoices]);

  useEffect(() => {
    localStorage.setItem("logs", JSON.stringify(logs));
  }, [logs]);

  useEffect(() => {
    localStorage.setItem("reminders", JSON.stringify(reminders));
  }, [reminders]);

  const startTimer = () => {
    if (!timerClient) return;
    setTimerRunning(true);
    setStartTime(Date.now());

    timerRef.current = setInterval(() => {
      console.log("timer running");
    }, 1000);
  };

  const stopTimer = () => {
    clearInterval(timerRef.current);
    setTimerRunning(false);

    const duration = Math.floor((Date.now() - startTime) / 1000);

    const newLog = {
      id: Date.now(),
      client: timerClient,
      description: timerDesc,
      seconds: duration,
      date: new Date().toISOString(),
    };

    setLogs([...logs, newLog]);
    setTimerClient("");
    setTimerDesc("");
  };

  const addClient = (name, email, rate) => {
    const newClient = {
      id: Date.now(),
      name,
      email,
      rate,
    };

    setClients([...clients, newClient]);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Freelancer Dashboard</h1>

      <button onClick={() => setTab("dashboard")}>Dashboard</button>
      <button onClick={() => setTab("clients")}>Clients</button>
      <button onClick={() => setTab("timer")}>Timer</button>

      {tab === "dashboard" && (
        <div>
          <h2>Overview</h2>
          <p>Clients: {clients.length}</p>
          <p>Invoices: {invoices.length}</p>
          <p>Time Logs: {logs.length}</p>
        </div>
      )}

      {tab === "timer" && (
        <div>
          <h2>Time Tracker</h2>

          <input
            placeholder="Client"
            value={timerClient}
            onChange={(e) => setTimerClient(e.target.value)}
          />

          <input
            placeholder="Description"
            value={timerDesc}
            onChange={(e) => setTimerDesc(e.target.value)}
          />

          {!timerRunning ? (
            <button onClick={startTimer}>Start</button>
          ) : (
            <button onClick={stopTimer}>Stop</button>
          )}
        </div>
      )}
    </div>
  );
}