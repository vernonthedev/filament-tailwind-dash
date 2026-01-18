import React from 'react';
import { AdminLayout } from '../layout/AdminLayout';
import { StatWidget } from '../ui/StatWidget';
import { Card, CardBody, CardHeader } from '../ui/Card';

export const DashboardPage: React.FC = () => {
  return (
    <AdminLayout>
      <div className="space-y-1">
        <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          Dashboard
        </h1>
        <p className="text-sm text-muted dark:text-muted-dark">
          Overview of your application&apos;s metrics.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatWidget
          label="Users"
          value="1,234"
          trend="+12.3% vs last month"
          description="Total registered users"
        />
        <StatWidget
          label="Active Sessions"
          value="89"
          trend="+4.7% today"
          description="Currently active sessions"
        />
        <StatWidget
          label="Revenue"
          value="USD 12,430"
          trend="+8.1% this week"
          description="Net revenue"
        />
        <StatWidget
          label="Churn rate"
          value="2.3%"
          description="Rolling 30‑day churn"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Recent users"
            description="Latest user registrations."
            actions={
              <button className="inline-flex h-8 items-center rounded-lg border border-border/80 bg-surface px-3 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-100 dark:border-border-dark/80 dark:bg-surface-dark dark:text-slate-100 dark:hover:bg-slate-900/80">
                View all
              </button>
            }
          />
          <CardBody className="p-0">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-border/70 text-sm dark:divide-border-dark/70">
                <thead className="bg-slate-50 text-xs uppercase tracking-[0.08em] text-muted dark:bg-slate-900/60 dark:text-muted-dark">
                  <tr>
                    <th className="px-4 py-2 text-left">Name</th>
                    <th className="px-4 py-2 text-left">Email</th>
                    <th className="px-4 py-2 text-left">Role</th>
                    <th className="px-4 py-2 text-left">Registered</th>
                    <th className="px-4 py-2 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60 bg-surface dark:divide-border-dark/60 dark:bg-surface-dark">
                  {[
                    {
                      name: 'Alice Johnson',
                      email: 'alice@example.com',
                      role: 'Admin',
                      date: '2026‑01‑15',
                      status: 'Active',
                    },
                    {
                      name: 'Bob Smith',
                      email: 'bob@example.com',
                      role: 'Editor',
                      date: '2026‑01‑14',
                      status: 'Active',
                    },
                    {
                      name: 'Carol Chen',
                      email: 'carol@example.com',
                      role: 'User',
                      date: '2026‑01‑13',
                      status: 'Invited',
                    },
                  ].map((user) => (
                    <tr key={user.email}>
                      <td className="whitespace-nowrap px-4 py-2 text-slate-900 dark:text-slate-50">
                        {user.name}
                      </td>
                      <td className="whitespace-nowrap px-4 py-2 text-slate-700 dark:text-slate-200">
                        {user.email}
                      </td>
                      <td className="whitespace-nowrap px-4 py-2 text-xs text-muted dark:text-muted-dark">
                        {user.role}
                      </td>
                      <td className="whitespace-nowrap px-4 py-2 text-xs text-muted dark:text-muted-dark">
                        {user.date}
                      </td>
                      <td className="whitespace-nowrap px-4 py-2 text-right">
                        <span
                          className={[
                            'inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium',
                            user.status === 'Active'
                              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-200'
                              : 'bg-amber-50 text-amber-700 dark:bg-amber-900/40 dark:text-amber-200',
                          ].join(' ')}
                        >
                          {user.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader
            title="Recent activity"
            description="Latest changes in your application."
          />
          <CardBody className="space-y-3">
            <ul className="space-y-3 text-xs">
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <div>
                  <p className="font-medium text-slate-900 dark:text-slate-50">
                    User &quot;alice@example.com&quot; verified email.
                  </p>
                  <p className="text-[11px] text-muted dark:text-muted-dark">
                    5 minutes ago
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-500" />
                <div>
                  <p className="font-medium text-slate-900 dark:text-slate-50">
                    New report generated: &quot;Weekly revenue&quot;.
                  </p>
                  <p className="text-[11px] text-muted dark:text-muted-dark">
                    32 minutes ago
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-amber-500" />
                <div>
                  <p className="font-medium text-slate-900 dark:text-slate-50">
                    3 users flagged for review.
                  </p>
                  <p className="text-[11px] text-muted dark:text-muted-dark">
                    1 hour ago
                  </p>
                </div>
              </li>
            </ul>
          </CardBody>
        </Card>
      </div>
    </AdminLayout>
  );
};