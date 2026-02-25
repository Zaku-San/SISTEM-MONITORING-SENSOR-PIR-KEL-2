import { useState, useEffect } from "react";

type DashboardPageProps = {
    mode: string;
    motion: number;
    alarm: boolean;
}

const DashboardPage = ({mode, motion, alarm}: DashboardPageProps) => {
    return (
        <>
            <section className="bg-amber-500 h-lvh flex justify-center items-center flex-col">
            <p className="">halo</p>
             <p>Mode: {mode}</p>
             <p>Motion: {motion}</p>
            <p>Alarm: {alarm ? "ON" : "OFF"}</p>
            </section>
        </>
    )
}

export default DashboardPage;