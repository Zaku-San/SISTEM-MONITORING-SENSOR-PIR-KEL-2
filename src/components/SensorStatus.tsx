import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Switch } from "./ui/switch";
import { Activity, Shield, ShieldOff } from "lucide-react";

interface SensorStatusProps {
  isArmed: boolean;
  onToggle: (value: boolean) => void;
}

export function SensorStatus({ isArmed, onToggle }: SensorStatusProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Status Sensor PIR
            </CardTitle>  
            <CardDescription>Monitoring sensor gerakan real-time</CardDescription>
          </div>
          <Badge variant={isArmed ? "default" : "secondary"} className="text-sm px-3 py-1">
            {isArmed ? "Aktif" : "Nonaktif"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {isArmed ? (
              <Shield className="h-10 w-10 text-primary" />
            ) : (
              <ShieldOff className="h-10 w-10 text-muted-foreground" />
            )}
            <div className="space-y-0.5">
              <p className="text-sm font-medium">Mode Sensor</p>
              <p className="text-sm text-muted-foreground">
                {isArmed ? "Sistem dalam mode siaga, deteksi aktif" : "Sistem dalam mode aman, deteksi nonaktif"}
              </p>
            </div>
          </div>
          <Switch checked={isArmed} onCheckedChange={onToggle} />
        </div>
      </CardContent>
    </Card>
  );
}