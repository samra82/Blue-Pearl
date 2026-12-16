import { Card, CardContent } from "@/components/ui/card";

type QuickStatsProps = {
  xp: number;
  badges: number;
  levels: number;
};

export default function QuickStats({ xp, badges, levels }: QuickStatsProps) {
  return (
    <section className="text-center py-6">
      <h2 className="text-2xl font-bold">Quick Stats</h2>
      <p className="text-gray-300">How you&apos;re doing</p>
      <div className="grid grid-cols-3 gap-6 mt-6 max-w-4xl mx-auto">
        <Card>
          <CardContent className="text-center p-6">
            <h3 className="text-xl font-bold">{xp}</h3>
            <p>XP Points</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center p-6">
            <h3 className="text-xl font-bold">{badges}</h3>
            <p>Badges earned</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center p-6">
            <h3 className="text-xl font-bold">{levels}</h3>
            <p>Completed Levels</p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
