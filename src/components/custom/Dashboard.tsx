import type { Metrics } from "../../types/metrics.type";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export const Dashboard = ({ metrics }: { metrics: Metrics }) => {
  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Active Users</CardTitle>
        </CardHeader>
        <CardContent>
          <p>{metrics.activeUsers}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Total Views</CardTitle>
        </CardHeader>
        <CardContent>
          <p>{metrics.totalViews}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Rate Conversion</CardTitle>
        </CardHeader>
        <CardContent>
          <p>{metrics.rateConvertion}</p>
        </CardContent>
      </Card>
    </div>
  )
}