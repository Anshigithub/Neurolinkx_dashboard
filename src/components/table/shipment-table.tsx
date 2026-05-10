"use client";

import {
    createColumnHelper,
    flexRender,
    getCoreRowModel,
    useReactTable,
} from "@tanstack/react-table";

import { useShipments } from "@/hooks/useShipments";

type Shipment = {
  id: number;
  customer: string;
  status: string;
  revenue: number;
};

const columnHelper =
  createColumnHelper<Shipment>();

const columns = [
  columnHelper.accessor("customer", {
    header: "Customer",
  }),

  columnHelper.accessor("status", {
    header: "Status",
  }),

  columnHelper.accessor("revenue", {
    header: "Revenue",
  }),
];

export default function ShipmentTable() {
  const { data = [] } = useShipments();

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel:
      getCoreRowModel(),
  });

  return (
    <table className="w-full border mt-8">
      <thead>
        {table.getHeaderGroups().map(
          (headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(
                (header) => (
                  <th
                    key={header.id}
                    className="border p-3 text-left"
                  >
                    {flexRender(
                      header.column.columnDef
                        .header,
                      header.getContext()
                    )}
                  </th>
                )
              )}
            </tr>
          )
        )}
      </thead>

      <tbody>
        {table.getRowModel().rows.map(
          (row) => (
            <tr key={row.id}>
              {row
                .getVisibleCells()
                .map((cell) => (
                  <td
                    key={cell.id}
                    className="border p-3"
                  >
                    {flexRender(
                      cell.column.columnDef
                        .cell,
                      cell.getContext()
                    )}
                  </td>
                ))}
            </tr>
          )
        )}
      </tbody>
    </table>
  );
}