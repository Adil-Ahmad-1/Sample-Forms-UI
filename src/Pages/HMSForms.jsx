
import React from "react";

export default function HMSForms() {
  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-6xl space-y-8">
        <Header />

        <div className="grid gap-6 md:grid-cols-2">
          <PatientForm />
          <DoctorForm />
          <AppointmentForm />
          <BillForm />
          <PrescriptionForm />
          <HospitalForm />
          <LabTestForm />
          <AdmissionForm />
        </div>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="flex items-center justify-between rounded-xl bg-white px-5 py-4 shadow-sm">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">
          HMS Forms (UI Only)
        </h1>
        <p className="text-sm text-slate-500">
          Patient · Doctor · Appointment · Billing · Prescription
        </p>
      </div>
      <div className="flex gap-2">
        <button className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">
          Preview
        </button>
        <button className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-slate-300">
          Export
        </button>
      </div>
    </div>
  );
}

/* 1) PATIENT FORM */
function PatientForm() {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <FormTitle title="Patient Registration" subtitle="based on Patient schema" />
      <form className="space-y-4">
        <div>
          <label className="form-label">Full Name *</label>
          <input className="form-input" name="name" placeholder="Muhammad Ali" />
        </div>
        <div>
          <label className="form-label">Gender *</label>
          <select className="form-input" name="gender" defaultValue="">
            <option value="" disabled>
              Select gender
            </option>
            <option value="male">male</option>
            <option value="female">female</option>
            <option value="other">other</option>
          </select>
        </div>
        <div>
          <label className="form-label">Date of Birth *</label>
          <input className="form-input" type="date" name="dateOfBirth" />
        </div>
        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
          Contact
        </p>
        <div className="space-y-3">
          <div>
            <label className="form-label">Phone</label>
            <input className="form-input" name="contact.phone" placeholder="+92..." />
          </div>
          <div>
            <label className="form-label">Email</label>
            <input className="form-input" name="contact.email" type="email" />
          </div>
          <div>
            <label className="form-label">Address</label>
            <input className="form-input" name="contact.address" />
          </div>
        </div>
        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
          Medical History (basic)
        </p>
        <div className="space-y-2 rounded-lg border border-slate-200 p-3">
          <div className="grid gap-3 md:grid-cols-3">
            <input
              className="form-input"
              name="medicalHistory[0].diagnosis"
              placeholder="Diagnosis"
            />
            <input
              className="form-input"
              name="medicalHistory[0].treatment"
              placeholder="Treatment"
            />
            <input
              className="form-input"
              name="medicalHistory[0].date"
              type="date"
            />
          </div>
          <button type="button" className="secondary-btn w-full">
            + Add History Row
          </button>
        </div>
        <button type="button" className="primary-btn w-full">
          Save Patient
        </button>
      </form>
    </div>
  );
}

/* 2) DOCTOR FORM */
function DoctorForm() {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <FormTitle title="Doctor Registration" subtitle="Doctor schema" />
      <form className="space-y-4">
        <div>
          <label className="form-label">Name *</label>
          <input className="form-input" name="name" placeholder="Dr. Ahmad" />
        </div>
        <div>
          <label className="form-label">Specialization *</label>
          <input
            className="form-input"
            name="specialization"
            placeholder="Cardiologist"
          />
        </div>
        <div>
          <label className="form-label">Email *</label>
          <input className="form-input" name="email" type="email" />
        </div>
        <div>
          <label className="form-label">Phone</label>
          <input className="form-input" name="phone" />
        </div>
        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
          Weekly Schedule
        </p>
        <div className="space-y-2 rounded-lg border border-slate-200 p-3">
          <div className="grid gap-2 md:grid-cols-3">
            <select className="form-input" name="schedule[0].day">
              <option>Monday</option>
              <option>Tuesday</option>
              <option>Wednesday</option>
            </select>
            <input
              className="form-input"
              name="schedule[0].startTime"
              type="time"
            />
            <input className="form-input" name="schedule[0].endTime" type="time" />
          </div>
          <button type="button" className="secondary-btn w-full">
            + Add Day
          </button>
        </div>
        <div>
          <label className="form-label">Experience (years)</label>
          <input className="form-input" name="experience" type="number" />
        </div>
        {/* from our additive schema */}
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="form-label">Hospital (id)</label>
            <input className="form-input" name="hospital" placeholder="HospitalId" />
          </div>
          <div>
            <label className="form-label">Department (id)</label>
            <input className="form-input" name="department" placeholder="DepartmentId" />
          </div>
        </div>
        <button type="button" className="primary-btn w-full">
          Save Doctor
        </button>
      </form>
    </div>
  );
}

/* 3) APPOINTMENT FORM */
function AppointmentForm() {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <FormTitle
        title="Appointment Booking"
        subtitle="patient, doctor, date, time, reason, status"
      />
      <form className="space-y-4">
        <div>
          <label className="form-label">Patient *</label>
          <input
            className="form-input"
            name="patient"
            placeholder="PatientId (ObjectId)"
          />
        </div>
        <div>
          <label className="form-label">Doctor *</label>
          <input
            className="form-input"
            name="doctor"
            placeholder="DoctorId (ObjectId)"
          />
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="form-label">Date *</label>
            <input className="form-input" name="date" type="date" />
          </div>
          <div>
            <label className="form-label">Time *</label>
            <input className="form-input" name="time" type="time" />
          </div>
        </div>
        <div>
          <label className="form-label">Reason</label>
          <textarea
            className="form-input"
            name="reason"
            rows={2}
            placeholder="Fever, follow-up, surgery consult..."
          />
        </div>
        <div>
          <label className="form-label">Status</label>
          <select className="form-input" name="status">
            <option value="scheduled">scheduled</option>
            <option value="completed">completed</option>
            <option value="cancelled">cancelled</option>
          </select>
        </div>
        {/* additive: hospital / dept */}
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="form-label">Hospital (id)</label>
            <input className="form-input" name="hospital" />
          </div>
          <div>
            <label className="form-label">Department (id)</label>
            <input className="form-input" name="department" />
          </div>
        </div>
        <button type="button" className="primary-btn w-full">
          Book Appointment
        </button>
      </form>
    </div>
  );
}

/* 4) BILL FORM */
function BillForm() {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <FormTitle title="Bill / Invoice" subtitle="Based on Bill schema" />
      <form className="space-y-4">
        <div>
          <label className="form-label">Patient *</label>
          <input className="form-input" name="patient" placeholder="PatientId" />
        </div>
        <div>
          <label className="form-label">Appointment</label>
          <input className="form-input" name="appointment" placeholder="AppointmentId" />
        </div>
        <div className="space-y-2 rounded-lg border border-slate-200 p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Bill Items
          </p>
          <div className="grid gap-2 md:grid-cols-2">
            <input
              className="form-input"
              name="items[0].description"
              placeholder="Consultation fee"
            />
            <input
              className="form-input"
              name="items[0].amount"
              type="number"
              placeholder="1000"
            />
          </div>
          <div className="grid gap-2 md:grid-cols-2">
            <input
              className="form-input"
              name="items[1].description"
              placeholder="Lab test"
            />
            <input
              className="form-input"
              name="items[1].amount"
              type="number"
            />
          </div>
          <button type="button" className="secondary-btn w-full">
            + Add Item
          </button>
        </div>
        <div>
          <label className="form-label">Total Amount</label>
          <input className="form-input" name="totalAmount" type="number" />
        </div>
        <div>
          <label className="form-label">Payment Status</label>
          <select className="form-input" name="paymentStatus">
            <option value="pending">pending</option>
            <option value="paid">paid</option>
          </select>
        </div>
        {/* additive */}
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="form-label">Invoice Number</label>
            <input className="form-input" name="invoiceNumber" />
          </div>
          <div>
            <label className="form-label">Payment Method</label>
            <select className="form-input" name="paymentMethod">
              <option value="cash">cash</option>
              <option value="card">card</option>
              <option value="bank">bank</option>
              <option value="online">online</option>
            </select>
          </div>
        </div>
        <button type="button" className="primary-btn w-full">
          Save Bill
        </button>
      </form>
    </div>
  );
}

/* 5) PRESCRIPTION FORM */
function PrescriptionForm() {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <FormTitle
        title="Prescription"
        subtitle="appointment, doctor, patient, medicines"
      />
      <form className="space-y-4">
        <div>
          <label className="form-label">Appointment *</label>
          <input className="form-input" name="appointment" placeholder="AppointmentId" />
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="form-label">Doctor *</label>
            <input className="form-input" name="doctor" placeholder="DoctorId" />
          </div>
          <div>
            <label className="form-label">Patient *</label>
            <input className="form-input" name="patient" placeholder="PatientId" />
          </div>
        </div>
        <div className="space-y-2 rounded-lg border border-slate-200 p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Medicines
          </p>
          <div className="grid gap-2 md:grid-cols-3">
            <input
              className="form-input"
              name="medicines[0].name"
              placeholder="Tab Panadol"
            />
            <input
              className="form-input"
              name="medicines[0].dosage"
              placeholder="1+1+1"
            />
            <input
              className="form-input"
              name="medicines[0].duration"
              placeholder="5 days"
            />
          </div>
          <button type="button" className="secondary-btn w-full">
            + Add Medicine
          </button>
        </div>
        <div>
          <label className="form-label">Notes</label>
          <textarea
            className="form-input"
            name="notes"
            rows={2}
            placeholder="Patient should rest..."
          />
        </div>
        {/* additive */}
        <div>
          <label className="form-label">Hospital (id)</label>
          <input className="form-input" name="hospital" />
        </div>
        <button type="button" className="primary-btn w-full">
          Save Prescription
        </button>
      </form>
    </div>
  );
}

/* 6) HOSPITAL FORM */
function HospitalForm() {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <FormTitle title="Hospital" subtitle="From Hospital schema" />
      <form className="space-y-4">
        <div>
          <label className="form-label">Hospital Name *</label>
          <input className="form-input" name="name" placeholder="City Hospital" />
        </div>
        <div>
          <label className="form-label">Registration No</label>
          <input className="form-input" name="registrationNumber" />
        </div>
        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
          Address
        </p>
        <div className="space-y-3">
          <input className="form-input" name="address.street" placeholder="Street" />
          <div className="grid gap-3 md:grid-cols-3">
            <input className="form-input" name="address.city" placeholder="City" />
            <input className="form-input" name="address.state" placeholder="State" />
            <input
              className="form-input"
              name="address.postalCode"
              placeholder="Postal Code"
            />
          </div>
          <input className="form-input" name="address.country" placeholder="Country" />
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="form-label">Phone</label>
            <input className="form-input" name="phone" />
          </div>
          <div>
            <label className="form-label">Email</label>
            <input className="form-input" name="email" type="email" />
          </div>
        </div>
        <div>
          <label className="form-label">Departments (text list)</label>
          <textarea
            className="form-input"
            name="departments"
            rows={2}
            placeholder="OPD, Emergency, Cardiology..."
          />
        </div>
        <div>
          <label className="form-label">Established Year</label>
          <input className="form-input" name="establishedYear" type="number" />
        </div>
        <button type="button" className="primary-btn w-full">
          Save Hospital
        </button>
      </form>
    </div>
  );
}

/* 7) LAB TEST FORM (additive) */
function LabTestForm() {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <FormTitle title="Lab Test Order" subtitle="(additive) patient → test" />
      <form className="space-y-4">
        <div>
          <label className="form-label">Patient *</label>
          <input className="form-input" name="patient" placeholder="PatientId" />
        </div>
        <div>
          <label className="form-label">Doctor</label>
          <input className="form-input" name="doctor" placeholder="DoctorId" />
        </div>
        <div>
          <label className="form-label">Appointment</label>
          <input className="form-input" name="appointment" placeholder="AppointmentId" />
        </div>
        <div>
          <label className="form-label">Test Name *</label>
          <input className="form-input" name="testName" placeholder="CBC" />
        </div>
        <div>
          <label className="form-label">Priority</label>
          <select className="form-input" name="priority">
            <option value="routine">routine</option>
            <option value="urgent">urgent</option>
          </select>
        </div>
        <button type="button" className="primary-btn w-full">
          Save Lab Test
        </button>
      </form>
    </div>
  );
}

/* 8) ADMISSION FORM (additive) */
function AdmissionForm() {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <FormTitle title="Admission / Inpatient" subtitle="(additive IPD module)" />
      <form className="space-y-4">
        <div>
          <label className="form-label">Patient *</label>
          <input className="form-input" name="patient" placeholder="PatientId" />
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="form-label">Doctor</label>
            <input className="form-input" name="doctor" placeholder="DoctorId" />
          </div>
          <div>
            <label className="form-label">Hospital</label>
            <input className="form-input" name="hospital" placeholder="HospitalId" />
          </div>
        </div>
        <div>
          <label className="form-label">Department</label>
          <input className="form-input" name="department" placeholder="DepartmentId" />
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="form-label">Admission Date</label>
            <input className="form-input" name="admissionDate" type="date" />
          </div>
          <div>
            <label className="form-label">Discharge Date</label>
            <input className="form-input" name="dischargeDate" type="date" />
          </div>
        </div>
        <div>
          <label className="form-label">Reason / Diagnosis</label>
          <textarea className="form-input" name="reason" rows={2} />
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="form-label">Room (id)</label>
            <input className="form-input" name="room" />
          </div>
          <div>
            <label className="form-label">Bed (id)</label>
            <input className="form-input" name="bed" />
          </div>
        </div>
        <div>
          <label className="form-label">Status</label>
          <select className="form-input" name="status" defaultValue="admitted">
            <option value="admitted">admitted</option>
            <option value="transferred">transferred</option>
            <option value="discharged">discharged</option>
            <option value="expired">expired</option>
          </select>
        </div>
        <button type="button" className="primary-btn w-full">
          Save Admission
        </button>
      </form>
    </div>
  );
}

/* shared */
function FormTitle({ title, subtitle }) {
  return (
    <div className="mb-4">
      <h2 className="text-base font-semibold text-slate-900">{title}</h2>
      {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
    </div>
  );
}
