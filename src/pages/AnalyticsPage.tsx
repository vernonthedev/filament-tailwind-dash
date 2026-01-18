import React from 'react';
import { Card, CardBody } from '../ui/Card';

export const AnalyticsPage: React.FC = () => {
  return (
    <div>
      <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-50">Analytics</h1>
      <Card className="mt-4">
        <CardBody>
          <p>This is the analytics page. Content coming soon!</p>
        </CardBody>
      </Card>
    </div>
  );
};
