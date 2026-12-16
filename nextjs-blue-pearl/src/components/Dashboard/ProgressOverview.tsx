"use client";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

type ProgressOverviewProps = {
  data: { level: string; progress: number }[];
};

export default function ProgressOverview({ data }: ProgressOverviewProps) {
  return (
    <section className="py-10 ">
      <h2 className="text-2xl font-bold text-center">Progress Overview</h2>
      <p className="text-center text-gray-300">Your journey so far</p>
      <div className="w-full max-w-4xl h-64 mx-auto mt-6 bg-white p-4 rounded-lg shadow-lg">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="level" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="progress" fill="#00ffff" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
