import { useState, useEffect, useRef } from "react";
import { SensorStatus } from "./components/SensorStatus";
import { MovementLogTable } from "./components/MovementLogTable";
import type { MovementLog } from "./components/MovementLogTable";
import { EditableSchedule } from "./components/EditableSchedule";
import type {Schedule} from "./components/EditableSchedule";
import { MovementChart } from "./components/MovementChart";
import type { ChartData } from "./components/MovementChart";
import { Toaster } from "./components/ui/sonner";
import { toast } from "sonner";
import { ref, onValue, update } from "firebase/database";
import {database} from "./firebase";



const generateChartData = (logs: MovementLog[]): ChartData[] => {
  const daysOfWeek = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const today = new Date();
  const chartData: ChartData[] = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(today.getDate() - i);

    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');

    const formattedDate = `${yyyy}-${mm}-${dd}`;
    const dayName = daysOfWeek[date.getDay()];

    const dayLogs = logs.filter(log => log.date === formattedDate);

    chartData.push({
      day: dayName,
      Normal: dayLogs.filter(l => l.status === "Normal").length,
      Siaga: dayLogs.filter(l => l.status === "Siaga").length,
      Bahaya: dayLogs.filter(l => l.status === "Bahaya").length,
    });
  }

  return chartData;
};

function App() {
  const [sensorArmed, setSensorArmed] = useState(false);
 const [logs, setLogs] = useState<MovementLog[]>([]);
 const dangerTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const alarmRef = useRef<HTMLAudioElement | null>(null);

  const [schedule, setSchedule] = useState<Schedule>({
    normal: { start: "07:00", end: "17:00" },
    siaga: { start: "17:01", end: "19:00" },
    bahaya: { start: "19:01", end: "06:59" },
  });

  const chartData = generateChartData(logs);

  const handleSensorToggle = async (value: boolean) => {
  const mode = value ? "ARMED" : "DISARM";

  await update(ref(database, "system"), {
    mode: mode
  });

  toast.success(
    value
      ? "Sensor PIR telah diaktifkan (ARMED)"
      : "Sensor PIR telah dinonaktifkan (DISARM)"
  );
};

  const handleUpdateSchedule = async (newSchedule: Schedule) => {
    await update(ref(database, "schedule"), {
      normal_start: newSchedule.normal.start,
      normal_end: newSchedule.normal.end,
      siaga_start: newSchedule.siaga.start,
      siaga_end: newSchedule.siaga.end,
      bahaya_start: newSchedule.bahaya.start,
      bahaya_end: newSchedule.bahaya.end,
    });
    toast.success("Jadwal monitoring berhasil diperbarui");
  };

  useEffect(() => {
  const modeRef = ref(database, "system/mode");

  const unsubscribe = onValue(modeRef, (snapshot) => {
    const mode = snapshot.val();

    if (mode === "ARMED") {
      setSensorArmed(true);
    } else {
      setSensorArmed(false);
    }
  });

  return () => unsubscribe();
}, []);

  useEffect(() => {
    const scheduleRef = ref(database, "schedule");

    const unsubscribe = onValue(scheduleRef, (snapshot) => {
      const data = snapshot.val();
      if (!data) return;

      setSchedule({
        normal: {
          start: data.normal_start,
          end: data.normal_end
        },
        siaga: {
          start: data.siaga_start,
          end: data.siaga_end
        },
        bahaya: {
          start: data.bahaya_start || "19:01",
          end: data.bahaya_end || "06:59"
        }
      });
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
  const logsRef = ref(database, "logs");

  const unsubscribe = onValue(logsRef, (snapshot) => {
    const data = snapshot.val();
    if (!data) {
      setLogs([]);
      return;
    }

    const parsedLogs: MovementLog[] = [];

    Object.keys(data).forEach((dateKey) => {
      const dayLogs = data[dateKey];

      Object.keys(dayLogs).forEach((logId) => {
        const log = dayLogs[logId];

        parsedLogs.push({
          id: logId,
          date: dateKey,
          time: log.time,
          status: log.status,
        });
      });
    });

    // Sort newest first
    parsedLogs.sort((a, b) => {
      const dateA = new Date(`${a.date} ${a.time}`);
      const dateB = new Date(`${b.date} ${b.time}`);
      return dateB.getTime() - dateA.getTime();
    });

    setLogs(parsedLogs);
  });

  return () => unsubscribe();
}, []);

useEffect(() => {
  if (logs.length === 0) return;

  const latestLog = logs[0];

  if (latestLog.status === "Bahaya") {

    toast.error("TERDETEKSI BAHAYA!", {
      duration: 10000,
      style: {
        background: "#dc2626",
        color: "#fff",
        fontWeight: "bold"
      }
    });

    if (alarmRef.current) {
      alarmRef.current.currentTime = 0;
      alarmRef.current.play();
    }

    if (dangerTimeoutRef.current) {
      clearTimeout(dangerTimeoutRef.current);
    }

    dangerTimeoutRef.current = setTimeout(() => {
      if (alarmRef.current) {
        alarmRef.current.pause();
        alarmRef.current.currentTime = 0;
      }
    }, 10000);
  }

}, [logs]);


  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto p-6 space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Dashboard Sensor PIR</h1>
          <p className="text-muted-foreground">
            Monitoring dan manajemen sistem deteksi gerakan
          </p>
        </div>

        <SensorStatus isArmed={sensorArmed} onToggle={handleSensorToggle} />

        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <MovementLogTable logs={logs} />
          </div>

          <div className="lg:col-span-2">
            <EditableSchedule schedule={schedule} onUpdate={handleUpdateSchedule} />
          </div>
        </div>

        <MovementChart data={chartData} />
      </div>

      <Toaster />
      <audio ref={alarmRef} src="./public/alarm.wav" preload="auto" />
    </div>
  );
}

export default App; 