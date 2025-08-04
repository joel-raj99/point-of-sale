"use client";
import React from "react";

export default function ProductTable() {
  const tableData = [
    {
      id: 1,
      itemID: "ITM-001",
      invoiceID: "INV-1001",
      customerName: "John Doe",
      productName: "Laptop",
      status: "Delivered",
    },
    {
      id: 2,
      itemID: "ITM-002",
      invoiceID: "INV-1002",
      customerName: "Alice Smith",
      productName: "Mobile Phone",
      status: "Pending",
    },
    {
      id: 3,
      itemID: "ITM-003",
      invoiceID: "INV-1003",
      customerName: "David Wilson",
      productName: "Tablet",
      status: "Cancelled",
    },
    {
      id: 4,
      itemID: "ITM-004",
      invoiceID: "INV-1004",
      customerName: "Emma Johnson",
      productName: "Headphones",
      status: "Shipped",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-700";
      case "Pending":
        return "bg-yellow-100 text-yellow-700";
      case "Cancelled":
        return "bg-red-100 text-red-700";
      case "Shipped":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="p-2 mt-4">
      <h2 className="text-sm font-bold mb-4">Product Orders</h2>
      <div className="">
        <table className="min-w-full border border-cyan-200 bg-white rounded-sm shadow-md">
          <thead className="">
            <tr>
              <th className="px-4 py-3 text-left text-black">Item ID</th>
              <th className="px-4 py-3 text-left text-black">Invoice ID</th>
              <th className="px-4 py-3 text-left text-black">Customer Name</th>
              <th className="px-4 py-3 text-left text-black">Product Name</th>
              <th className="px-4 py-3 text-left text-black">Status</th>
            </tr>
          </thead>
          <tbody>
            {tableData.map((row) => (
              <tr key={row.id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-3">{row.itemID}</td>
                <td className="px-4 py-3">{row.invoiceID}</td>
                <td className="px-4 py-3">{row.customerName}</td>
                <td className="px-4 py-3">{row.productName}</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                      row.status
                    )}`}
                  >
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
