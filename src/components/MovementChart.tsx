import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export interface ChartData {
  day: string;
  Normal: number;
  Siaga: number;
  Bahaya: number;
}

interface MovementChartProps {
  data: ChartData[];
}

export function MovementChart({ data }: MovementChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Grafik Movement Log Per Minggu</CardTitle>
        <CardDescription>Visualisasi deteksi gerakan dalam 7 hari terakhir</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Legend />
            <div className="mt">
            <Bar dataKey="Normal" fill="#22c55e" name="Normal (Hijau)" />
            <Bar dataKey="Siaga" fill="#eab308" name="Siaga (Kuning)" />
            <Bar dataKey="Bahaya" fill="#ef4444" name="Bahaya (Merah)" />
            </div>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}