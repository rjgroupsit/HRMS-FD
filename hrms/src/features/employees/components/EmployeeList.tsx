
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

type Employee = {
  employeeId: string;
  employeeName: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  employeeStatus: string;
};

export default function EmployeesPage() {
  const router = useRouter();

  const [employees, setEmployees] = useState<Employee[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("employees");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setEmployees(parsed);
      }
    } catch {
      console.error("Unable to load employees");
    }
  }, []);

  const activeCount = employees.filter(
    (e) => (e.employeeStatus || "Active") === "Active"
  ).length;

  const inactiveCount = employees.filter(
    (e) => e.employeeStatus === "Inactive"
  ).length;

  const leaveCount = employees.filter(
    (e) => e.employeeStatus === "On Leave"
  ).length;

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const keyword = search.toLowerCase();

      const matchesSearch = [
        employee.employeeId,
        employee.employeeName,
        employee.email,
        employee.department,
        employee.designation,
      ]
        .join(" ")
        .toLowerCase()
        .includes(keyword);

      const status = employee.employeeStatus || "Active";
      const matchesStatus =
        statusFilter === "All" || status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [employees, search, statusFilter]);

  const getInitials = (name: string) =>
    name
      .split(" ")
      .filter(Boolean)
      .map((word) => word[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200";
      case "Inactive":
        return "bg-red-50 text-red-700 ring-1 ring-red-200";
      case "On Leave":
        return "bg-amber-50 text-amber-700 ring-1 ring-amber-200";
      default:
        return "bg-gray-100 text-gray-600 ring-1 ring-gray-200";
    }
  };

  const stats = [
    {
      title: "Total Employees",
      value: employees.length,
      icon: "👥",
      color: "bg-indigo-50 text-indigo-600",
      detail: "Registered employees",
    },
    {
      title: "Active Employees",
      value: activeCount,
      icon: "✓",
      color: "bg-emerald-50 text-emerald-600",
      detail: "Currently working",
    },
    {
      title: "Inactive Employees",
      value: inactiveCount,
      icon: "⊘",
      color: "bg-red-50 text-red-600",
      detail: "Not currently active",
    },
    {
      title: "On Leave",
      value: leaveCount,
      icon: "◷",
      color: "bg-amber-50 text-amber-600",
      detail: "Currently on leave",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f6fb] p-4 sm:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[2px] text-indigo-600">
            <span className="h-2 w-2 rounded-full bg-indigo-600" />
            Human Resource Management
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Employee Management
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage your workforce, employee details and employment status.
          </p>
        </div>

        <button
          onClick={() => router.push("/employees/add")}
          className="group flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-700 hover:shadow-xl"
        >
          <span className="text-xl transition-transform group-hover:rotate-90">
            +
          </span>
          Add New Employee
        </button>
      </div>

      {/* Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, index) => (
          <div
            key={stat.title}
            className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>
                <h2 className="mt-3 text-3xl font-bold text-slate-900">
                  {stat.value}
                </h2>
              </div>

              <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl font-bold ${stat.color}`}>
                {stat.icon}
              </div>
            </div>

            <p className="mt-4 text-xs text-slate-400">
              {stat.detail}
            </p>

            <div className="absolute bottom-0 left-0 h-1 w-0 bg-indigo-500 transition-all duration-500 group-hover:w-full" />
          </div>
        ))}
      </div>

      {/* Employee Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* Table Header */}
        <div className="border-b border-slate-100 p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Employee Directory
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                View and manage all employee information.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              {/* Search */}
              <div className="relative">
                <svg
                  className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <circle cx="11" cy="11" r="7" strokeWidth="2" />
                  <path d="m16 16 4 4" strokeWidth="2" />
                </svg>

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search employees..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50 sm:w-64"
                />
              </div>

              {/* Status Filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-600 outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="On Leave">On Leave</option>
              </select>
            </div>
          </div>
        </div>

        {/* Employee Count */}
        <div className="flex items-center justify-between bg-slate-50/70 px-5 py-3">
          <p className="text-xs font-medium text-slate-500">
            Showing{" "}
            <span className="font-bold text-slate-800">
              {filteredEmployees.length}
            </span>{" "}
            of {employees.length} employees
          </p>

          <span className="rounded-lg bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
            Employee Records
          </span>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead>
              <tr className="border-y border-slate-100 bg-white text-[11px] uppercase tracking-wider text-slate-400">
                <th className="px-6 py-4 font-semibold">Employee</th>
                <th className="px-5 py-4 font-semibold">Employee ID</th>
                <th className="px-5 py-4 font-semibold">Department</th>
                <th className="px-5 py-4 font-semibold">Designation</th>
                <th className="px-5 py-4 font-semibold">Contact</th>
                <th className="px-5 py-4 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.map((employee) => {
                const status = employee.employeeStatus || "Active";

                return (
                  <tr
                    key={employee.employeeId}
                    className="group border-b border-slate-100 transition-colors duration-200 hover:bg-indigo-50/40"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-sm font-bold text-indigo-700 transition-transform group-hover:scale-110">
                          {getInitials(employee.employeeName || "?")}
                        </div>

                        <div>
                          <p className="font-semibold text-slate-800">
                            {employee.employeeName}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {employee.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-md bg-slate-100 px-2.5 py-1 font-semibold text-slate-600">
                        {employee.employeeId}
                      </span>
                    </td>

                    <td className="px-5 py-4 font-medium text-slate-600">
                      {employee.department}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {employee.designation}
                    </td>

                    <td className="px-5 py-4 text-slate-500">
                      {employee.phone}
                    </td>

                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(status)}`}>
                        <span className="h-1.5 w-1.5 rounded-full bg-current" />
                        {status}
                      </span>
                    </td>
                  </tr>
                );
              })}

              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-16 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-2xl">
                      👥
                    </div>

                    <h3 className="mt-4 font-semibold text-slate-800">
                      No employees found
                    </h3>

                    <p className="mt-2 text-sm text-slate-400">
                      {search || statusFilter !== "All"
                        ? "Try changing your search or filter."
                        : "Start building your team by adding your first employee."}
                    </p>

                    {!search && statusFilter === "All" && (
                      <button
                        onClick={() => router.push("/employees/add")}
                        className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
                      >
                        + Add Employee
                      </button>
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex flex-col justify-between gap-2 border-t border-slate-100 px-6 py-4 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-400">
            Employee Management System
          </p>

          <p className="text-xs font-medium text-slate-500">
            Total Records: {filteredEmployees.length}
          </p>
        </div>
      </div>
    </div>
  );
}
