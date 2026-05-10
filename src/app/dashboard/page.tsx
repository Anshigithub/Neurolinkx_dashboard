"use client";

import ShipmentTable from "@/components/table/shipment-table";

export default function DashboardPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">
        Dashboard
      </h1>

      <ShipmentTable />
    </div>
  );
}