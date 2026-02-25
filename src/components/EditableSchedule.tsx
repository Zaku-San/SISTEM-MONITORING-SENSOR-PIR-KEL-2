import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Pencil, Save, X } from "lucide-react";
import { Badge } from "./ui/badge";

export interface Schedule {
  normal: { start: string; end: string };
  siaga: { start: string; end: string };
  bahaya: { start: string; end: string };
}

interface EditableScheduleProps {
  schedule: Schedule;
  onUpdate: (schedule: Schedule) => void;
}

export function EditableSchedule({ schedule, onUpdate }: EditableScheduleProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedSchedule, setEditedSchedule] = useState<Schedule>(schedule);

  const handleSave = () => {
    onUpdate(editedSchedule);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedSchedule(schedule);
    setIsEditing(false);
  };

  const handleChange = (
    category: keyof Schedule,
    field: "start" | "end",
    value: string
  ) => {
    setEditedSchedule((prev) => ({
      ...prev,
      [category]: {
        ...prev[category],
        [field]: value,
      },
    }));
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Jadwal Monitoring</CardTitle>
            <CardDescription>Atur waktu untuk status Normal, Siaga, dan Bahaya</CardDescription>
          </div>
          {!isEditing ? (
            <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
              <Pencil className="h-4 w-4 mr-2" />
              Edit
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleCancel}>
                <X className="h-4 w-4 mr-2" />
                Batal
              </Button>
              <Button size="sm" onClick={handleSave}>
                <Save className="h-4 w-4 mr-2" />
                Simpan
              </Button>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Normal Schedule */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge className="bg-green-500 hover:bg-green-500/80 text-white">Normal</Badge>
            <span className="text-sm text-muted-foreground">Jam operasional normal</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="normal-start">Waktu Mulai</Label>
              {isEditing ? (
                <Input
                  id="normal-start"
                  type="time"
                  value={editedSchedule.normal.start}
                  onChange={(e) => handleChange("normal", "start", e.target.value)}
                />
              ) : (
                <div className="text-2xl font-mono font-semibold">{schedule.normal.start}</div>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="normal-end">Waktu Selesai</Label>
              {isEditing ? (
                <Input
                  id="normal-end"
                  type="time"
                  value={editedSchedule.normal.end}
                  onChange={(e) => handleChange("normal", "end", e.target.value)}
                />
              ) : (
                <div className="text-2xl font-mono font-semibold">{schedule.normal.end}</div>
              )}
            </div>
          </div>
        </div>

        {/* Siaga Schedule */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge className="bg-yellow-500 hover:bg-yellow-500/80 text-white">Siaga</Badge>
            <span className="text-sm text-muted-foreground">Status siaga monitoring</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="siaga-start">Waktu Mulai</Label>
              {isEditing ? (
                <Input
                  id="siaga-start"
                  type="time"
                  value={editedSchedule.siaga.start}
                  onChange={(e) => handleChange("siaga", "start", e.target.value)}
                />
              ) : (
                <div className="text-2xl font-mono font-semibold">{schedule.siaga.start}</div>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="siaga-end">Waktu Selesai</Label>
              {isEditing ? (
                <Input
                  id="siaga-end"
                  type="time"
                  value={editedSchedule.siaga.end}
                  onChange={(e) => handleChange("siaga", "end", e.target.value)}
                />
              ) : (
                <div className="text-2xl font-mono font-semibold">{schedule.siaga.end}</div>
              )}
            </div>
          </div>
        </div>

        {/* Bahaya Schedule */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge className="bg-red-500 hover:bg-red-500/80 text-white">Bahaya</Badge>
            <span className="text-sm text-muted-foreground">Waktu di luar jam operasional</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="bahaya-start">Waktu Mulai</Label>
              {isEditing ? (
                <Input
                  id="bahaya-start"
                  type="time"
                  value={editedSchedule.bahaya.start}
                  onChange={(e) => handleChange("bahaya", "start", e.target.value)}
                />
              ) : (
                <div className="text-2xl font-mono font-semibold">{schedule.bahaya.start}</div>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="bahaya-end">Waktu Selesai</Label>
              {isEditing ? (
                <Input
                  id="bahaya-end"
                  type="time"
                  value={editedSchedule.bahaya.end}
                  onChange={(e) => handleChange("bahaya", "end", e.target.value)}
                />
              ) : (
                <div className="text-2xl font-mono font-semibold">{schedule.bahaya.end}</div>
              )}
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="mt-6 pt-6 border-t">
          <div className="space-y-2 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">Tentang Jadwal Monitoring</p>
            <ul className="space-y-1 list-disc list-inside">
              <li>Sistem otomatis mendeteksi status berdasarkan waktu deteksi</li>
              <li>Status <span className="font-semibold text-green-600">Normal</span> untuk aktivitas di jam operasional</li>
              <li>Status <span className="font-semibold text-yellow-600">Siaga</span> untuk periode transisi</li>
              <li>Status <span className="font-semibold text-red-600">Bahaya</span> untuk deteksi di luar jam kerja</li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}