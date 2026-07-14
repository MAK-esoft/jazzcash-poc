import { useState } from 'react';
import Sidebar from '../components/dashboard/Sidebar';
import TopBar from '../components/dashboard/TopBar';
import BalanceCard from '../components/dashboard/BalanceCard';
import QuickActions from '../components/dashboard/QuickActions';
import StatCards from '../components/dashboard/StatCards';
import SpendingChart from '../components/dashboard/SpendingChart';
import PromoCard from '../components/dashboard/PromoCard';
import TransactionsTable from '../components/dashboard/TransactionsTable';
import NexusChat from '../components/common/NexusChat';

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-soft">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="lg:pl-64 flex flex-col min-h-screen">
        <TopBar onMenuClick={() => setSidebarOpen(true)} />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 space-y-6">
          {/* Row A — balance + quick actions */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4">
              <BalanceCard />
            </div>
            <div className="lg:col-span-8">
              <QuickActions />
            </div>
          </div>

          {/* Row B — stat cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            <StatCards />
          </div>

          {/* Row C — spending chart + promo */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8">
              <SpendingChart />
            </div>
            <div className="lg:col-span-4">
              <PromoCard />
            </div>
          </div>

          {/* Row D — transactions */}
          <TransactionsTable />

          <p className="text-center text-xs text-muted pb-4">
            JazzCash Clone — demo project with dummy data. Not affiliated with JazzCash.
          </p>
        </main>
      </div>

      <NexusChat />
    </div>
  );
}
