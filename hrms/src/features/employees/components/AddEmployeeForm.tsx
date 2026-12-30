
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type FormData = Record<string, string>;

const steps = [
  {
    title: "Personal Details",
    description: "Employee basic and personal information",
    fields: [
      { name: "employeeId", label: "Employee ID", required: true },
      { name: "employeeName", label: "Employee Name", required: true },
      { name: "email", label: "Email Address", type: "email", required: true },
      { name: "phone", label: "Phone Number", type: "tel", required: true },
      { name: "dob", label: "Date of Birth", type: "date", required: true },
      { name: "gender", label: "Gender", type: "select", options: ["Male", "Female", "Other"], required: true },
      { name: "maritalStatus", label: "Marital Status", type: "select", options: ["Single", "Married", "Divorced", "Widowed"] },
      { name: "bloodGroup", label: "Blood Group", type: "select", options: ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"] },
      { name: "nationality", label: "Nationality", placeholder: "Indian" },
      { name: "currentAddress", label: "Current Address", type: "textarea" },
      { name: "permanentAddress", label: "Permanent Address", type: "textarea" },
    ],
  },
  {
    title: "Employment Details",
    description: "Department, designation and employee work details",
    fields: [
      { name: "joiningDate", label: "Date of Joining", type: "date", required: true },
      { name: "department", label: "Department", type: "select", options: ["HR", "Finance", "IT", "Sales", "Marketing", "Operations", "Administration"], required: true },
      { name: "designation", label: "Designation", required: true },
      { name: "employmentType", label: "Employment Type", type: "select", options: ["Permanent", "Contract", "Temporary", "Intern", "Part-time", "Full-time"], required: true },
      { name: "workLocation", label: "Work Location" },
      { name: "role", label: "System Role", type: "select", options: ["Employee", "HR", "Manager", "Admin"], required: true },
      { name: "reportingManager", label: "Reporting Manager" },
      { name: "workShift", label: "Work Shift", type: "select", options: ["General Shift", "Morning Shift", "Evening Shift", "Night Shift", "Rotational Shift"] },
      { name: "employeeStatus", label: "Employee Status", type: "select", options: ["Active", "Probation", "Notice Period", "Inactive"] },
      { name: "probationPeriod", label: "Probation Period", placeholder: "e.g. 3 Months" },
    ],
  },
  {
    title: "Salary Details",
    description: "Employee compensation and salary components",
    fields: [
      { name: "basicSalary", label: "Basic Salary", type: "number", required: true },
      { name: "hra", label: "House Rent Allowance", type: "number" },
      { name: "allowances", label: "Other Allowances", type: "number" },
      { name: "grossSalary", label: "Gross Salary", type: "number" },
      { name: "deductions", label: "Other Deductions", type: "number" },
      { name: "netSalary", label: "Net Salary", type: "number" },
      { name: "paymentFrequency", label: "Payment Frequency", type: "select", options: ["Monthly", "Weekly", "Daily"] },
      { name: "effectiveDate", label: "Salary Effective Date", type: "date" },
    ],
  },
  {
    title: "Bank & Statutory Details",
    description: "Bank account and statutory information",
    fields: [
      { name: "bankName", label: "Bank Name" },
      { name: "accountHolder", label: "Account Holder Name" },
      { name: "accountNumber", label: "Account Number" },
      { name: "ifsc", label: "IFSC Code" },
      { name: "pan", label: "PAN Number" },
      { name: "aadhaar", label: "Aadhaar Number" },
      { name: "uan", label: "UAN Number" },
      { name: "esi", label: "ESI Number" },
    ],
  },
  {
    title: "Emergency & Documents",
    description: "Emergency contact and employee documents",
    fields: [
      { name: "fatherName", label: "Father Name" },
      { name: "motherName", label: "Mother Name" },
      { name: "emergencyName", label: "Emergency Contact Name" },
      { name: "relationship", label: "Relationship", type: "select", options: ["Father", "Mother", "Spouse", "Brother", "Sister", "Other"] },
      { name: "emergencyPhone", label: "Emergency Contact Number", type: "tel" },
    ],
  },
];

const inputClass =
  "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

export default function AddEmployeeForm() {
  const router = useRouter();

  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({});
  const [photo, setPhoto] = useState("");
  const [photoName, setPhotoName] = useState("");
  const [documents, setDocuments] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const currentStep = steps[activeStep];

  const updateField = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateStep = () => {
    const requiredFields = currentStep.fields.filter(
      (field) => field.required
    );

    const missingField = requiredFields.find(
      (field) => !formData[field.name]?.trim()
    );

    if (missingField) {
      setMessage(`${missingField.label} is required.`);
      return false;
    }

    if (
      activeStep === 0 &&
      formData.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      setMessage("Please enter a valid email address.");
      return false;
    }

    if (
      activeStep === 0 &&
      formData.phone &&
      !/^\+?[0-9\s-]{10,15}$/.test(formData.phone)
    ) {
      setMessage("Please enter a valid phone number.");
      return false;
    }

    setMessage("");
    return true;
  };

  const nextStep = () => {
    if (!validateStep()) return;

    setActiveStep((prev) => Math.min(prev + 1, steps.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const previousStep = () => {
    setMessage("");
    setActiveStep((prev) => Math.max(prev - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePhoto = (file?: File) => {
    if (!file) return;

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setMessage("Only JPG and PNG photos are allowed.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setMessage("Photo size must be below 2 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setPhoto(String(reader.result));
      setPhotoName(file.name);
      setMessage("");
    };

    reader.readAsDataURL(file);
  };

  const handleDocuments = (files: FileList | null) => {
    if (!files) return;

    const selectedFiles = Array.from(files);

    const invalidFile = selectedFiles.find(
      (file) =>
        !["application/pdf", "image/jpeg", "image/png"].includes(file.type)
    );

    if (invalidFile) {
      setMessage("Only PDF, JPG and PNG documents are allowed.");
      return;
    }

    if (selectedFiles.some((file) => file.size > 5 * 1024 * 1024)) {
      setMessage("Each document must be below 5 MB.");
      return;
    }

    setDocuments((prev) => [
      ...prev,
      ...selectedFiles.map((file) => file.name),
    ]);

    setMessage("");
  };

  const saveEmployee = () => {
    if (!validateStep()) return;

    setSaving(true);

    try {
      const employees = JSON.parse(
        localStorage.getItem("employees") || "[]"
      );

      const employeeExists = employees.some(
        (employee: FormData) =>
          employee.employeeId?.toLowerCase() ===
          formData.employeeId?.trim().toLowerCase()
      );

      if (employeeExists) {
        setMessage("This Employee ID already exists.");
        setSaving(false);
        return;
      }

      const newEmployee = {
        ...formData,
        employeeId: formData.employeeId.trim(),
        employeeName: formData.employeeName.trim(),
        email: formData.email.trim(),
        profilePhoto: photo,
        profilePhotoName: photoName,
        documents,
        createdAt: new Date().toISOString(),
      };

      localStorage.setItem(
        "employees",
        JSON.stringify([...employees, newEmployee])
      );

      setMessage("Employee added successfully!");

      setTimeout(() => {
        router.push("/employees");
      }, 800);
    } catch {
      setMessage("Unable to save employee. Please check storage space.");
      setSaving(false);
    }
  };

  const calculateSalary = () => {
    const basic = Number(formData.basicSalary || 0);
    const hra = Number(formData.hra || 0);
    const allowances = Number(formData.allowances || 0);
    const deductions = Number(formData.deductions || 0);

    const gross = basic + hra + allowances;
    const net = gross - deductions;

    setFormData((prev) => ({
      ...prev,
      grossSalary: String(gross),
      netSalary: String(net),
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="mb-1 text-sm text-gray-500">
            Employees / Add Employee
          </p>
          <h1 className="text-2xl font-bold text-gray-800">
            Create Employee
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Register and manage employee information
          </p>
        </div>

        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
        >
          Cancel
        </button>
      </div>

      {/* Main Card */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        {/* Progress */}
        <div className="border-b border-gray-200 p-5">
          <div className="mb-3 flex justify-between">
            <span className="text-sm font-semibold text-gray-800">
              Employee Registration
            </span>
            <span className="text-sm font-semibold text-blue-600">
              Step {activeStep + 1} of {steps.length}
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-300"
              style={{
                width: `${((activeStep + 1) / steps.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Step Navigation */}
        <div className="grid grid-cols-2 gap-2 border-b border-gray-200 p-4 sm:grid-cols-3 lg:grid-cols-5">
          {steps.map((step, index) => (
            <button
              key={step.title}
              type="button"
              onClick={() => {
                if (index <= activeStep) {
                  setActiveStep(index);
                  setMessage("");
                }
              }}
              className={`flex items-center gap-2 rounded-lg border p-3 text-left transition ${
                activeStep === index
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : index < activeStep
                    ? "border-green-200 bg-green-50 text-green-700"
                    : "border-gray-200 text-gray-500"
              }`}
            >
              <span className="text-lg">
                {index < activeStep ? "✓" : step.fields ? "●" : "○"}
              </span>
              <span className="text-xs font-semibold sm:text-sm">
                {step.title}
              </span>
            </button>
          ))}
        </div>

        {/* Form */}
        <div className="p-5">

          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-xl">
              {currentStep.icon}
            </div>
            <div>
              <h2 className="font-bold text-gray-800">
                {currentStep.title}
              </h2>
              <p className="text-xs text-gray-500">
                {currentStep.description}
              </p>
            </div>
          </div>

          {/* Photo Upload */}
          {activeStep === 0 && (
            <div className="mb-6 flex flex-wrap items-center gap-4 rounded-xl border border-dashed border-gray-300 bg-gray-50 p-4">
              <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-gray-200">
                {photo ? (
                  <img
                    src={photo}
                    alt="Employee profile"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="text-3xl">👤</span>
                )}
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-800">
                  Profile Photo
                </h3>
                <p className="mb-2 text-xs text-gray-500">
                  JPG or PNG, maximum 2 MB
                </p>
                <label className="inline-block cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700">
                  Upload Photo
                  <input
                    type="file"
                    accept="image/png,image/jpeg"
                    className="hidden"
                    onChange={(e) => handlePhoto(e.target.files?.[0])}
                  />
                </label>
                {photoName && (
                  <p className="mt-2 text-xs text-gray-500">
                    {photoName}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Fields */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {currentStep.fields.map((field) => (
              <div
                key={field.name}
                className={
                  field.type === "textarea"
                    ? "sm:col-span-2 lg:col-span-3"
                    : ""
                }
              >
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  {field.label}
                  {field.required && (
                    <span className="ml-1 text-red-500">*</span>
                  )}
                </label>

                {field.type === "select" ? (
                  <select
                    required={field.required}
                    className={inputClass}
                    value={formData[field.name] || ""}
                    onChange={(e) =>
                      updateField(field.name, e.target.value)
                    }
                  >
                    <option value="">Select {field.label}</option>
                    {field.options?.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                ) : field.type === "textarea" ? (
                  <textarea
                    rows={3}
                    placeholder={`Enter ${field.label.toLowerCase()}`}
                    className={inputClass}
                    value={formData[field.name] || ""}
                    onChange={(e) =>
                      updateField(field.name, e.target.value)
                    }
                  />
                ) : (
                  <input
                    type={field.type || "text"}
                    required={field.required}
                    min={field.type === "number" ? "0" : undefined}
                    placeholder={
                      field.placeholder ||
                      `Enter ${field.label.toLowerCase()}`
                    }
                    className={inputClass}
                    value={formData[field.name] || ""}
                    onChange={(e) =>
                      updateField(field.name, e.target.value)
                    }
                  />
                )}
              </div>
            ))}
          </div>

          {/* Salary Calculation */}
          {activeStep === 2 && (
            <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-4">
              <h3 className="mb-3 text-sm font-bold text-gray-800">
                Salary Calculation
              </h3>
              <button
                type="button"
                onClick={calculateSalary}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Calculate Gross & Net Salary
              </button>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-white p-3">
                  <p className="text-xs text-gray-500">Gross Salary</p>
                  <p className="font-bold text-gray-800">
                    ₹{formData.grossSalary || "0"}
                  </p>
                </div>
                <div className="rounded-lg bg-white p-3">
                  <p className="text-xs text-gray-500">Net Salary</p>
                  <p className="font-bold text-green-700">
                    ₹{formData.netSalary || "0"}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Document Upload */}
          {activeStep === 4 && (
            <div className="mt-6 rounded-xl border border-gray-200 p-4">
              <h3 className="mb-3 text-sm font-bold text-gray-800">
                Employee Documents
              </h3>

              <p className="mb-3 text-xs text-gray-500">
                Upload PDF, JPG or PNG documents. Maximum 5 MB each.
              </p>

              <input
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => handleDocuments(e.target.files)}
                className="w-full rounded-lg border border-gray-300 p-3 text-sm"
              />

              {documents.map((document, index) => (
                <div
                  key={`${document}-${index}`}
                  className="mt-2 flex items-center justify-between rounded-lg bg-gray-50 p-2 text-sm"
                >
                  <span className="truncate text-gray-700">
                    📄 {document}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setDocuments((prev) =>
                        prev.filter((_, i) => i !== index)
                      )
                    }
                    className="ml-2 text-red-500"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Message */}
          {message && (
            <div className="mt-5 rounded-lg border border-blue-100 bg-blue-50 p-3 text-sm text-blue-700">
              {message}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 bg-gray-50 p-5">
          <button
            type="button"
            disabled={activeStep === 0}
            onClick={previousStep}
            className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-100 disabled:opacity-40"
          >
            ← Previous
          </button>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700"
            >
              Cancel
            </button>

            {activeStep < steps.length - 1 ? (
              <button
                type="button"
                onClick={nextStep}
                className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Next Step →
              </button>
            ) : (
              <button
                type="button"
                disabled={saving}
                onClick={saveEmployee}
                className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Employee"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
