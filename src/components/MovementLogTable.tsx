import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible";
import { ChevronDown, ChevronRight, ChevronLeft, ChevronRight as ChevronRightIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

export interface MovementLog {
  id: string;
  date: string;
  time: string;
  status: "Normal" | "Siaga" | "Bahaya";
}

interface MovementLogTableProps {
  logs: MovementLog[];
}

interface GroupedLogs {
  date: string;
  logs: MovementLog[];
  summary: {
    Normal: number;
    Siaga: number;
    Bahaya: number;
  };
}

export function MovementLogTable({ logs }: MovementLogTableProps) {
  const [openDates, setOpenDates] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  const groupedLogs = logs.reduce((acc: GroupedLogs[], log) => {
    const existingDate = acc.find(group => group.date === log.date);
    
    if (existingDate) {
      existingDate.logs.push(log);
      existingDate.summary[log.status]++;
    } else {
      acc.push({
        date: log.date,
        logs: [log],
        summary: {
          Normal: log.status === "Normal" ? 1 : 0,
          Siaga: log.status === "Siaga" ? 1 : 0,
          Bahaya: log.status === "Bahaya" ? 1 : 0,
        }
      });
    }
    
    return acc;
  }, []);

  const totalPages = Math.ceil(groupedLogs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = groupedLogs.slice(startIndex, endIndex);

  const toggleDate = (date: string) => {
    setOpenDates(prev => 
      prev.includes(date) 
        ? prev.filter(d => d !== date)
        : [...prev, date]
    );
  };

  

  const goToPage = (page: number) => {
    setCurrentPage(page);
  };

  const goToPreviousPage = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1));
  };

  const goToNextPage = () => {
    setCurrentPage(prev => Math.min(prev + 1, totalPages));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Normal":
        return "bg-green-500 hover:bg-green-500/80 text-white shadow-[0_0_15px_rgba(34,197,94,0.5)]";
      case "Siaga":
        return "bg-yellow-500 hover:bg-yellow-500/80 text-white shadow-[0_0_15px_rgba(234,179,8,0.5)]";
      case "Bahaya":
        return "bg-red-500 hover:bg-red-500/80 text-white shadow-[0_0_15px_rgba(239,68,68,0.5)]";
      default:
        return "";
    }
  };


  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push('...');
        pages.push(currentPage - 1);
        pages.push(currentPage);
        pages.push(currentPage + 1);
        pages.push('...');
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>Movement Log Table</CardTitle>
        <CardDescription>Riwayat deteksi gerakan sensor PIR</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col  min-h-0">
        
        <div className="flex-1 min-h-0">
          {groupedLogs.length === 0 ? (
            <div className="text-center text-muted-foreground py-8">
              Belum ada data deteksi
            </div>
          ) : (
            <ScrollArea className="h-105 w-full">
            <div className="space-y-2">
              {currentData.map((group) => (
                <Collapsible
                  key={group.date}
                  open={openDates.includes(group.date)}
                  onOpenChange={() => toggleDate(group.date)}
                >
                  <CollapsibleTrigger className="w-full">
                    <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-3">
                        {openDates.includes(group.date) ? (
                          <ChevronDown className="h-4 w-4" />
                        ) : (
                          <ChevronRight className="h-4 w-4" />
                        )}
                        <span className="font-semibold">{group.date}</span>
                        <span className="text-sm text-muted-foreground">
                          ({group.logs.length} deteksi)
                        </span>
                      </div>
                      <div className="flex gap-2">
                        {group.summary.Normal > 0 && (
                          <Badge className={getStatusColor("Normal")}>
                            Normal: {group.summary.Normal}
                          </Badge>
                        )}
                        {group.summary.Siaga > 0 && (
                          <Badge className={getStatusColor("Siaga")}>
                            Siaga: {group.summary.Siaga}
                          </Badge>
                        )}
                        {group.summary.Bahaya > 0 && (
                          <Badge className={getStatusColor("Bahaya")}>
                            Bahaya: {group.summary.Bahaya}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <div className="mt-2 ml-4 border rounded-lg overflow-hidden">
                      
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Waktu</TableHead>
                            <TableHead>Status</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {group.logs.map((log) => (
                            <TableRow key={log.id}>
                              <TableCell className="font-mono">{log.time}</TableCell>
                              <TableCell>
                                <Badge className={getStatusColor(log.status)}>
                                  {log.status}
                                </Badge>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                      
                  </CollapsibleContent>
                </Collapsible>
              ))}
            </div>
            </ScrollArea>
          )}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between mt-4">
            <div className="text-sm text-muted-foreground">
              Menampilkan {startIndex + 1}-{Math.min(endIndex, groupedLogs.length)} dari {groupedLogs.length} hari
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={goToPreviousPage}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              
              {getPageNumbers().map((page, index) => (
                typeof page === 'number' ? (
                  <Button
                    key={index}
                    variant={currentPage === page ? "default" : "outline"}
                    size="sm"
                    onClick={() => goToPage(page)}
                    className="min-w-10"
                  >
                    {page}
                  </Button>
                ) : (
                  <span key={index} className="px-2">
                    {page}
                  </span>
                )
              ))}
              
              <Button
                variant="outline"
                size="sm"
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
              >
                <ChevronRightIcon className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
        
      </CardContent>
    </Card>
  );
}