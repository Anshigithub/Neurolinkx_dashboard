"use client";

import Button from "@/components/ui/button";

export default function DashboardPage() {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          Logistics Dashboard
        </h1>

        <Button>Export CSV</Button>
      </div>

      <div className="grid grid-cols-4 gap-4 mt-8">
        <div className="p-6 rounded-2xl border">
          <h2 className="text-sm text-gray-500">
            Total Shipments
          </h2>

          <p className="text-3xl font-bold mt-2">
            1,245
          </p>
        </div>

        <div className="p-6 rounded-2xl border">
          <h2 className="text-sm text-gray-500">
            Revenue
          </h2>

          <p className="text-3xl font-bold mt-2">
            $52K
          </p>
        </div>
      </div>
    </div>
  );
}